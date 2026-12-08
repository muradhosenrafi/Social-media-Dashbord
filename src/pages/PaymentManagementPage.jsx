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
  refunds: "Refund Requests",
  disputes: "Disputes",
  reports: "Payment Reports",
};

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
        ? "&status=REFUND_PENDING,REFUNDED"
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

  async function runPaymentAction(action) {
    if (!selected) return;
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
    if (action === "hold" && !window.confirm("Only continue if the payment provider confirms these funds are held.")) return;
    if (action === "verify" && !window.confirm("Have you checked this transaction with the payment provider?")) return;
    setBusy(true);
    try {
      const result = await api(`/api/admin/payments/${selected.id}/action`, {
        method: "PATCH",
        headers: { "Idempotency-Key": crypto.randomUUID() },
        body: JSON.stringify({
          action,
          evidenceReference: evidence.trim(),
          note: note.trim(),
          providerCustodyConfirmed: action === "hold",
        }),
      });
      setNotice(
        action === "verify"
          ? "Provider check recorded. Payment is verified; funds have not been held."
          : `Payment marked ${statusLabel(result.payment.status)}.`,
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
          ? "Refund requests"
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
          <i /> Booking custody disabled
        </span>
      </header>
      {error && <div className="form-message error" role="alert">{error}</div>}
      {notice && <div className="form-message success" role="status">{notice}</div>}
      <div className="payment-stat-grid">
        <StatCard icon="▣" label="Pending verification" value={overview?.pendingVerification ?? "—"} tone="purple" />
        <StatCard icon="↗" label="Pending wallet top-ups" value={overview?.pendingTopUps ?? "—"} tone="amber" />
        <StatCard icon="৳" label="Client wallet available" value={money((overview?.walletAvailablePaisa || 0) / 100)} tone="green" />
        <StatCard icon="⬟" label="Legacy payment records marked held" value={money(overview?.paymentHeld)} tone="amber" />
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
                      <th>STATUS</th>
                      <th>REQUESTED</th>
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
                        <td><PaymentStatusBadge value={item.status} /></td>
                        <td>{dateTime(item.createdAt)}</td>
                        <td className="finance-actions">
                          {item.status === "PENDING" && (
                            <>
                              <button className="approve" onClick={() => runWithdrawalAction(item, "approve")} disabled={busy}>Approve</button>
                              <button className="reject" onClick={() => runWithdrawalAction(item, "reject")} disabled={busy}>Reject</button>
                            </>
                          )}
                          {item.status === "APPROVED" && (
                            <button onClick={() => runWithdrawalAction(item, "mark_paid")} disabled={busy}>Record payout</button>
                          )}
                        </td>
                      </tr>
                    ))
                  : records.map((item) => (
                      <tr key={item.id} className={selected?.id === item.id ? "selected" : ""} onClick={() => setSelected(item)}>
                        <td>{item.providerTransactionId || item.bookingReference}</td>
                        <td>
                          <div className="finance-member">
                            {item.payer?.avatar ? <img src={item.payer.avatar} alt="" /> : <span>{item.payer?.name?.[0] || "M"}</span>}
                            {item.payer?.name || "Member"}
                          </div>
                        </td>
                        <td>{item.method}</td>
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
                    <td colSpan="7" className="finance-empty">
                      <span>▣</span>
                      <strong>No saved {tab === "withdrawals" ? "withdrawal requests" : "payment records"} yet</strong>
                      <small>This view uses database records. No sample transactions are being shown.</small>
                    </td>
                  </tr>
                )}
                {busy && (
                  <tr>
                    <td colSpan="7" className="finance-loading">Loading finance records…</td>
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
