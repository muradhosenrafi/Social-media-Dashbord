import { useEffect, useState } from "react";
import { api, apiMessage, dateTime, money, statusLabel } from "../lib/index.js";
import { StatCard } from "../components/common/index.js";
import {
  PaymentReviewSidebar,
  PaymentStatusBadge,
  PaymentWorkflowFooter,
} from "../components/payments/index.js";

const PAGE_TITLES = {
  payments: "Payment Management",
  withdrawals: "Withdrawals",
  refunds: "Refund Management",
  disputes: "Disputes",
  reports: "Payment Reports",
};

function refundAmounts(amount) {
  const grossPaisa = Math.max(0, Math.round(Number(amount || 0) * 100));
  const feePaisa = Math.round(grossPaisa * 0.1);
  return { grossAmount: grossPaisa / 100, feeAmount: feePaisa / 100, refundAmount: (grossPaisa - feePaisa) / 100 };
}

export default function PaymentManagementPage({ section = "payments" }) {
  const [overview, setOverview] = useState(null);
  const [records, setRecords] = useState([]);
  const [withdrawals, setWithdrawals] = useState([]);
  const [selected, setSelected] = useState(null);
  const [tab, setTab] = useState(section);
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [pagination, setPagination] = useState({ page: 1, pages: 1, total: 0, pageSize: 10 });
  const [evidence, setEvidence] = useState("");
  const [note, setNote] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [reload, setReload] = useState(0);

  useEffect(() => {
    setTab(section);
    setPage(1);
  }, [section]);

  useEffect(() => {
    let active = true;
    setBusy(true);
    setError("");
    const statusFilter =
      tab === "refunds"
        ? "&provider=datenexa_wallet&refundEligible=true&status=HELD,RELEASE_PENDING,DISPUTED,REFUND_PENDING"
        : tab === "disputes"
          ? "&status=DISPUTED"
          : "";
    Promise.all([
      api("/api/admin/payments/overview"),
      api(`/api/admin/payments?page=${page}&q=${encodeURIComponent(search)}${statusFilter}`),
      api(`/api/admin/withdrawals?page=${page}`),
    ])
      .then(([summary, paymentData, withdrawalData]) => {
        if (!active) return;
        setOverview(summary.summary);
        setRecords(paymentData.payments || []);
        setWithdrawals(withdrawalData.withdrawals || []);
        setPagination(
          tab === "withdrawals" ? withdrawalData.pagination : paymentData.pagination,
        );
        setSelected(
          (current) =>
            (paymentData.payments || []).find((item) => item.id === current?.id) ||
            (paymentData.payments || [])[0] ||
            null,
        );
      })
      .catch((requestError) => {
        if (active) setError(apiMessage(requestError));
      })
      .finally(() => {
        if (active) setBusy(false);
      });
    return () => {
      active = false;
    };
  }, [page, search, tab, reload]);

  async function runPaymentAction(action, target = selected) {
    if (!target) return;
    const actionNote = note.trim() || (action === "refund_issue" || action === "refund_approve" ? "Admin issued a 90% wallet refund; 10% retained." : "");
    setError("");
    setNotice("");
    if (["verify", "hold"].includes(action) && !evidence.trim()) {
      setError(
        action === "verify"
          ? "Enter the provider transaction ID or verification reference."
          : "Enter the provider custody confirmation reference.",
      );
      return;
    }
    if (action === "return_to_hold" && !note.trim()) {
      setError("Enter an Admin review note before returning the disputed payment to hold.");
      return;
    }
    if (["refund_approve", "refund_reject", "refund_issue"].includes(action) && actionNote.length < 5) {
      setError("Enter an Admin decision note of at least 5 characters for this refund.");
      return;
    }
    if (action === "hold" && !window.confirm("Only continue if the payment provider confirms these funds are held.")) return;
    if (action === "verify" && !window.confirm("Have you checked this transaction with the payment provider?")) return;
    if (action === "return_to_hold" && !window.confirm("Return this disputed DateNexa wallet payment to HELD? It will remain reserved until both parties confirm.")) return;
    if (action === "refund_approve" && !window.confirm(`Approve a 90% refund of ${money(target.amount)} to ${target.payer?.name || "this payer"}'s main wallet? The other 10% will be retained.`)) return;
    if (action === "refund_reject" && !window.confirm("Reject this refund and restore the payment's previous status?")) return;
    if (action === "refund_issue") {
      const amounts = refundAmounts(target.amount);
      if (!window.confirm(`Refund ${money(amounts.refundAmount)} (90%) to ${target.payer?.name || "this payer"}'s main wallet from ${money(target.amount)}? ${money(amounts.feeAmount)} (10%) will be retained.`)) return;
    }
    setBusy(true);
    try {
      const result = await api(`/api/admin/payments/${target.id}/action`, {
        method: "PATCH",
        headers: { "Idempotency-Key": crypto.randomUUID() },
        body: JSON.stringify({
          action,
          evidenceReference: evidence.trim(),
          note: actionNote,
          providerCustodyConfirmed: action === "hold",
        }),
      });
      setNotice(
        action === "verify"
          ? "Provider check recorded. Payment is verified; funds have not been held."
          : action === "refund_issue"
            ? "90% refund credited to the payer's main wallet; 10% retained."
          : action === "refund_approve"
            ? "90% refund approved to the payer's main wallet; 10% retained."
          : `Payment marked ${statusLabel(result.payment.status)}.`,
      );
      setEvidence("");
      setNote("");
      setSelected(result.payment || target);
      setReload((value) => value + 1);
    } catch (requestError) {
      setError(apiMessage(requestError));
    } finally {
      setBusy(false);
    }
  }

  async function runWithdrawalAction(withdrawal, action) {
    setError("");
    setNotice("");
    const payoutReference = evidence.trim();
    if (
      action === "mark_paid" &&
      (!payoutReference || !window.confirm("Confirm the bKash, Nagad, or bank transfer was actually sent."))
    )
      return;
    setBusy(true);
    try {
      await api(`/api/admin/withdrawals/${withdrawal.id}/action`, {
        method: "PATCH",
        headers: { "Idempotency-Key": crypto.randomUUID() },
        body: JSON.stringify({
          action,
          payoutReference,
          confirmManualTransfer: action === "mark_paid",
          note: note.trim(),
        }),
      });
      setNotice(
        action === "mark_paid"
          ? "Manual payout and reference recorded."
          : `Withdrawal ${action === "approve" ? "approved" : "rejected"}.`,
      );
      setEvidence("");
      setNote("");
      setReload((value) => value + 1);
    } catch (requestError) {
      setError(apiMessage(requestError));
    } finally {
      setBusy(false);
    }
  }

  async function copyWithdrawalDestination(item) {
    const details = item.destinationDetails || {};
    const text = [
      item.method,
      details.bankName,
      details.accountName,
      details.accountNumber || item.destinationMasked,
      details.branch,
      details.routingNumber,
    ]
      .filter(Boolean)
      .join(" · ");
    try {
      await navigator.clipboard.writeText(text);
      setNotice("Partner payout destination copied.");
    } catch {
      setError("Could not copy automatically. Open the partner destination and copy it manually.");
    }
  }

  const pageTitle = PAGE_TITLES[tab] || "Payment Management";
  const tableHeading =
    tab === "withdrawals"
      ? "Withdrawal requests"
      : tab === "disputes"
        ? "Disputed payments"
        : tab === "refunds"
          ? "Member wallet refunds"
          : "Recent transactions";

  return (
    <div className="payment-page">
      <header className="payment-title-row">
        <div>
          <span className="eyebrow">DATENEXA FINANCE</span>
          <h1>{pageTitle}</h1>
          <p>Review recorded transactions and audited manual actions.</p>
        </div>
        <span className="integration-pill">
          <i /> Wallet reserve · gateway pending
        </span>
      </header>
      {error && <div className="form-message error" role="alert">{error}</div>}
      {notice && <div className="form-message success" role="status">{notice}</div>}
      <div className="payment-stat-grid">
        <StatCard icon="▣" label="Pending verification" value={overview?.pendingVerification ?? "—"} tone="purple" />
        <StatCard icon="↗" label="Pending wallet top-ups" value={overview?.pendingTopUps ?? "—"} tone="amber" />
        <StatCard icon="৳" label="Client wallet available" value={money((overview?.walletAvailablePaisa || 0) / 100)} tone="green" />
        <StatCard icon="⬟" label="Recorded held transactions" value={money(overview?.paymentHeld)} tone="amber" />
      </div>

      <div className="payment-main-grid">
        <section className="panel finance-table-panel">
          <div className="finance-panel-head">
            <div>
              <h2>{tableHeading}</h2>
              <p>{pagination.total || 0} saved records · newest first</p>
            </div>
            <div className="finance-search">
              <span>⌕</span>
              <input
                value={search}
                placeholder="Search transaction or booking"
                onChange={(event) => {
                  setSearch(event.target.value);
                  setPage(1);
                }}
              />
            </div>
          </div>
          <div className="finance-tabs">
            {[
              ["payments", "Payments"],
              ["withdrawals", "Withdrawals"],
              ["refunds", "Refunds"],
              ["disputes", "Disputes"],
              ["reports", "Reports"],
            ].map(([id, label]) => (
              <button
                key={id}
                className={tab === id ? "active" : ""}
                onClick={() => {
                  setTab(id);
                  setPage(1);
                }}
              >
                {label}
              </button>
            ))}
          </div>
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  {tab === "withdrawals" ? (
                    <>
                      <th>PARTNER</th>
                      <th>DESTINATION</th>
                      <th>AMOUNT</th>
                      <th>PARTNER WALLET CHECK</th>
                      <th>STATUS</th>
                      <th>REQUESTED</th>
                      <th>ACTION</th>
                    </>
                  ) : tab === "refunds" ? (
                    <>
                      <th>MEMBER</th>
                      <th>PAYMENT</th>
                      <th>PAID</th>
                      <th>MAIN BALANCE</th>
                      <th>10% RETAINED</th>
                      <th>90% TO MAIN BALANCE</th>
                      <th>STATUS</th>
                      <th>ACTION</th>
                    </>
                  ) : (
                    <>
                      <th>REFERENCE</th>
                      <th>MEMBER</th>
                      <th>TYPE</th>
                      <th>AMOUNT</th>
                      <th>STATUS</th>
                      <th>DATE</th>
                      <th>ACTION</th>
                    </>
                  )}
                </tr>
              </thead>
              <tbody>
                {tab === "withdrawals"
                  ? withdrawals.map((item) => (
                      <tr key={item.id}>
                        <td>
                          <div className="finance-member">
                            {item.partner?.avatar ? <img src={item.partner.avatar} alt="" /> : <span>{item.partner?.name?.[0] || "P"}</span>}
                            {item.partner?.name || "Partner"}
                          </div>
                        </td>
                        <td>
                          <div>{item.method} · {item.destinationMasked}</div>
                          {item.destinationDetails && (
                            <>
                              <small>
                                {item.destinationDetails.bankName || item.destinationDetails.accountName || ""}{" "}
                                {item.destinationDetails.accountNumber || ""}
                              </small>
                              <button className="view-payment" onClick={() => copyWithdrawalDestination(item)}>
                                Copy destination
                              </button>
                            </>
                          )}
                        </td>
                        <td>{money(item.amount)}</td>
                        <td><small>Available after request: {money((item.walletAvailablePaisa || 0) / 100)}</small><br /><small>Held total: {money((item.walletHeldPaisa || 0) / 100)}</small><br /><small className={item.reserveVerified ? "text-emerald-700" : "text-red-700"}>{item.reserveVerified ? `Reserved for this request: ${money((item.reservedPaisa || 0) / 100)} ✓` : "No matching wallet reserve — payout blocked"}</small></td>
                        <td><PaymentStatusBadge value={item.status} /></td>
                        <td>{dateTime(item.createdAt)}</td>
                        <td className="finance-actions">
                          {item.status === "PENDING" && (
                            <>
                              <button className="approve" onClick={() => runWithdrawalAction(item, "approve")} disabled={busy || !item.reserveVerified}>Approve</button>
                              <button className="reject" onClick={() => runWithdrawalAction(item, "reject")} disabled={busy}>Reject</button>
                            </>
                          )}
                          {item.status === "APPROVED" && (
                            <button onClick={() => runWithdrawalAction(item, "mark_paid")} disabled={busy || !item.reserveVerified}>Record payout</button>
                          )}
                        </td>
                      </tr>
                    ))
                  : tab === "refunds" ? records.map((item) => {
                      const amounts = refundAmounts(item.amount);
                      const alreadyRefunded = item.status === "REFUNDED";
                      const awaitingReview = item.status === "REFUND_PENDING";
                      const refundAction = awaitingReview ? "refund_approve" : "refund_issue";
                      const bothConfirmed = Boolean(item.clientConfirmedAt && item.partnerConfirmedAt);
                      const allowed = !bothConfirmed && (awaitingReview || ["HELD", "RELEASE_PENDING", "DISPUTED"].includes(item.status));
                      return (
                      <tr key={item.id} className={selected?.id === item.id ? "selected" : ""} onClick={() => setSelected(item)}>
                        <td>
                          <div className="finance-member">
                            {item.payer?.avatar ? <img src={item.payer.avatar} alt="" /> : <span>{item.payer?.name?.[0] || "M"}</span>}
                            {item.payer?.name || "Member"}
                          </div>
                          <small className="refund-member-meta">{item.payer?.email || "—"}</small>
                          <small className="refund-member-meta">{[item.payer?.username && `@${item.payer.username}`, item.payer?.accountType].filter(Boolean).join(" · ")}</small>
                        </td>
                        <td><div>{item.bookingReference}</div><small>{item.paymentType === "dating" ? item.postTitle || "Dating payment" : item.paymentType}</small></td>
                        <td>{money(amounts.grossAmount)}</td>
                        <td>{money((item.payerWalletAvailablePaisa || 0) / 100)}</td>
                        <td>{money(alreadyRefunded ? item.refundFeeAmount : amounts.feeAmount)}</td>
                        <td>{money(alreadyRefunded ? item.refundAmount : amounts.refundAmount)}</td>
                        <td><PaymentStatusBadge value={item.status} /></td>
                        <td onClick={(event) => event.stopPropagation()}>
                          {alreadyRefunded ? <button disabled>Refunded</button> : allowed ? <button className="approve" disabled={busy} onClick={() => runPaymentAction(refundAction, item)}>{awaitingReview ? "Approve 90%" : "Refund 90%"}</button> : <button className="view-payment" onClick={() => setSelected(item)}>View</button>}
                        </td>
                      </tr>
                      );
                    }) : records.map((item) => (
                      <tr key={item.id} className={selected?.id === item.id ? "selected" : ""} onClick={() => setSelected(item)}>
                        <td>{item.providerTransactionId || item.bookingReference}</td>
                        <td>
                          <div className="finance-member">
                            {item.payer?.avatar ? <img src={item.payer.avatar} alt="" /> : <span>{item.payer?.name?.[0] || "M"}</span>}
                            {item.payer?.name || "Member"}
                          </div>
                        </td>
                        <td><div>{item.paymentType === "dating" ? "Dating request" : item.method}</div>{item.postTitle && <small>{item.postTitle}</small>}</td>
                        <td>{money(item.amount)}</td>
                        <td><PaymentStatusBadge value={item.status} /></td>
                        <td>{dateTime(item.createdAt)}</td>
                        <td>
                          <button
                            className="view-payment"
                            onClick={(event) => {
                              event.stopPropagation();
                              setSelected(item);
                            }}
                          >
                            View
                          </button>
                        </td>
                      </tr>
                    ))}
                {!busy && !error && (tab === "withdrawals" ? withdrawals.length : records.length) === 0 && (
                  <tr>
                    <td colSpan={tab === "refunds" ? 8 : 7} className="finance-empty">
                      <span>▣</span>
                      <strong>{tab === "refunds" ? "No eligible wallet payment records yet" : `No saved ${tab === "withdrawals" ? "withdrawal requests" : "payment records"} yet`}</strong>
                      <small>{tab === "refunds" ? "Eligible paid members appear here; each refund returns 90% to their main wallet and retains 10%." : "This view uses database records. No sample transactions are being shown."}</small>
                    </td>
                  </tr>
                )}
                {busy && (
                  <tr>
                    <td colSpan={tab === "refunds" ? 8 : 7} className="finance-loading">Loading finance records…</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
          <div className="finance-pagination">
            <span>
              {pagination.total
                ? `${(page - 1) * pagination.pageSize + 1}–${Math.min(page * pagination.pageSize, pagination.total)} of ${pagination.total}`
                : "0 records"}
            </span>
            <div>
              <button disabled={page <= 1 || busy} onClick={() => setPage((value) => Math.max(1, value - 1))}>Previous</button>
              <span>Page {pagination.page} / {pagination.pages}</span>
              <button disabled={page >= pagination.pages || busy} onClick={() => setPage((value) => Math.min(pagination.pages, value + 1))}>Next</button>
            </div>
          </div>
        </section>

        <PaymentReviewSidebar
          tab={tab}
          selected={selected}
          withdrawals={withdrawals}
          evidence={evidence}
          setEvidence={setEvidence}
          note={note}
          setNote={setNote}
          busy={busy}
          onRunPaymentAction={runPaymentAction}
          onRunWithdrawalAction={runWithdrawalAction}
        />
      </div>

      <PaymentWorkflowFooter overview={overview} />
    </div>
  );
}
