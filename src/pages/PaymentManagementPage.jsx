import { useEffect, useState } from "react";
import { api, apiMessage } from "../lib/index.js";

const money = (amount) =>
  `৳${Number(amount || 0).toLocaleString("en-BD", { minimumFractionDigits: 0, maximumFractionDigits: 2 })}`;
const dateTime = (value) =>
  value
    ? new Date(value).toLocaleString("en-BD", {
        dateStyle: "medium",
        timeStyle: "short",
      })
    : "—";
const statusLabel = (status = "") =>
  status
    .replaceAll("_", " ")
    .toLowerCase()
    .replace(/\b\w/g, (letter) => letter.toUpperCase());

export default function PaymentManagementPage({ section = "payments" }) {
  const [overview, setOverview] = useState(null);
  const [records, setRecords] = useState([]);
  const [withdrawals, setWithdrawals] = useState([]);
  const [selected, setSelected] = useState(null);
  const [tab, setTab] = useState(section);
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [pagination, setPagination] = useState({
    page: 1,
    pages: 1,
    total: 0,
    pageSize: 10,
  });
  const [commission, setCommission] = useState({
    commissionPercent: 10,
    providerFeePercent: 0,
    taxPercent: 0,
  });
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
    const requests = [
      api("/api/admin/payments/overview"),
      api(
        `/api/admin/payments?page=${page}&q=${encodeURIComponent(search)}${statusFilter}`,
      ),
      api(`/api/admin/withdrawals?page=${page}`),
      api("/api/admin/commission-settings"),
    ];
    Promise.all(requests)
      .then(([summary, paymentData, withdrawalData, commissionData]) => {
        if (!active) return;
        setOverview(summary.summary);
        setRecords(paymentData.payments || []);
        setWithdrawals(withdrawalData.withdrawals || []);
        setPagination(
          tab === "withdrawals"
            ? withdrawalData.pagination
            : paymentData.pagination,
        );
        setCommission(commissionData.settings || commission);
        setSelected(
          (current) =>
            (paymentData.payments || []).find(
              (item) => item.id === current?.id,
            ) ||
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
    if (
      action === "hold" &&
      !window.confirm(
        "Only continue if the payment provider confirms these funds are held.",
      )
    )
      return;
    if (
      action === "verify" &&
      !window.confirm(
        "Have you checked this transaction with the payment provider?",
      )
    )
      return;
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
      (!payoutReference ||
        !window.confirm(
          "Confirm the bKash, Nagad, or bank transfer was actually sent.",
        ))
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
      setError(
        "Could not copy automatically. Open the partner destination and copy it manually.",
      );
    }
  }

  const pageTitle =
    {
      payments: "Payment Management",
      withdrawals: "Withdrawals",
      refunds: "Refund Requests",
      disputes: "Disputes",
      reports: "Payment Reports",
    }[tab] || "Payment Management";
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
      {error && (
        <div className="form-message error" role="alert">
          {error}
        </div>
      )}
      {notice && (
        <div className="form-message success" role="status">
          {notice}
        </div>
      )}
      <div className="payment-stat-grid">
        <StatCard
          icon="▣"
          label="Pending verification"
          value={overview?.pendingVerification ?? "—"}
          tone="purple"
        />
        <StatCard
          icon="↗"
          label="Pending wallet top-ups"
          value={overview?.pendingTopUps ?? "—"}
          tone="amber"
        />
        <StatCard
          icon="৳"
          label="Client wallet available"
          value={money((overview?.walletAvailablePaisa || 0) / 100)}
          tone="green"
        />
        <StatCard
          icon="⬟"
          label="Legacy payment records marked held"
          value={money(overview?.paymentHeld)}
          tone="amber"
        />
      </div>

      <div className="payment-main-grid">
        <section className="panel finance-table-panel">
          <div className="finance-panel-head">
            <div>
              <h2>
                {tab === "withdrawals"
                  ? "Withdrawal requests"
                  : tab === "disputes"
                    ? "Disputed payments"
                    : tab === "refunds"
                      ? "Refund requests"
                      : "Recent transactions"}
              </h2>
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
                            {item.partner?.avatar ? (
                              <img src={item.partner.avatar} alt="" />
                            ) : (
                              <span>{item.partner?.name?.[0] || "P"}</span>
                            )}
                            {item.partner?.name || "Partner"}
                          </div>
                        </td>
                        <td>
                          <div>
                            {item.method} · {item.destinationMasked}
                          </div>
                          {item.destinationDetails && (
                            <>
                              <small>
                                {item.destinationDetails.bankName ||
                                  item.destinationDetails.accountName ||
                                  ""}{" "}
                                {item.destinationDetails.accountNumber || ""}
                              </small>
                              <button
                                className="view-payment"
                                onClick={() => copyWithdrawalDestination(item)}
                              >
                                Copy destination
                              </button>
                            </>
                          )}
                        </td>
                        <td>{money(item.amount)}</td>
                        <td>
                          <Status value={item.status} />
                        </td>
                        <td>{dateTime(item.createdAt)}</td>
                        <td className="finance-actions">
                          {item.status === "PENDING" && (
                            <>
                              <button
                                className="approve"
                                onClick={() =>
                                  runWithdrawalAction(item, "approve")
                                }
                                disabled={busy}
                              >
                                Approve
                              </button>
                              <button
                                className="reject"
                                onClick={() =>
                                  runWithdrawalAction(item, "reject")
                                }
                                disabled={busy}
                              >
                                Reject
                              </button>
                            </>
                          )}
                          {item.status === "APPROVED" && (
                            <button
                              onClick={() =>
                                runWithdrawalAction(item, "mark_paid")
                              }
                              disabled={busy}
                            >
                              Record payout
                            </button>
                          )}
                        </td>
                      </tr>
                    ))
                  : records.map((item) => (
                      <tr
                        key={item.id}
                        className={selected?.id === item.id ? "selected" : ""}
                        onClick={() => setSelected(item)}
                      >
                        <td>
                          {item.providerTransactionId || item.bookingReference}
                        </td>
                        <td>
                          <div className="finance-member">
                            {item.payer?.avatar ? (
                              <img src={item.payer.avatar} alt="" />
                            ) : (
                              <span>{item.payer?.name?.[0] || "M"}</span>
                            )}
                            {item.payer?.name || "Member"}
                          </div>
                        </td>
                        <td>{item.method}</td>
                        <td>{money(item.amount)}</td>
                        <td>
                          <Status value={item.status} />
                        </td>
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
                {!busy &&
                  !error &&
                  (tab === "withdrawals"
                    ? withdrawals.length
                    : records.length) === 0 && (
                    <tr>
                      <td colSpan="7" className="finance-empty">
                        <span>▣</span>
                        <strong>
                          No saved{" "}
                          {tab === "withdrawals"
                            ? "withdrawal requests"
                            : "payment records"}{" "}
                          yet
                        </strong>
                        <small>
                          This view uses database records. No sample
                          transactions are being shown.
                        </small>
                      </td>
                    </tr>
                  )}
                {busy && (
                  <tr>
                    <td colSpan="7" className="finance-loading">
                      Loading finance records…
                    </td>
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
              <button
                disabled={page <= 1 || busy}
                onClick={() => setPage((value) => Math.max(1, value - 1))}
              >
                Previous
              </button>
              <span>
                Page {pagination.page} / {pagination.pages}
              </span>
              <button
                disabled={page >= pagination.pages || busy}
                onClick={() =>
                  setPage((value) => Math.min(pagination.pages, value + 1))
                }
              >
                Next
              </button>
            </div>
          </div>
        </section>

        <aside className="panel verify-panel">
          <div className="verify-panel-head">
            <span>⬡</span>
            <div>
              <h2>
                {tab === "withdrawals" ? "Manual payout" : "Review payment"}
              </h2>
              <p>All changes are recorded in admin activity.</p>
            </div>
          </div>
          {tab === "withdrawals" ? (
            <div className="verify-panel-body">
              <p className="finance-hint">
                Approve reserves the partner’s available wallet balance. Then
                send the payout manually to the destination shown in the table
                and use “Record payout” with the real transfer reference.
                Rejecting returns the reserved amount to their available
                balance.
              </p>
              <label className="finance-label">
                Payout transfer reference
                <input
                  value={evidence}
                  onChange={(event) => setEvidence(event.target.value)}
                  placeholder="Enter actual payout reference"
                />
              </label>
              <label className="finance-label">
                Admin note
                <textarea
                  value={note}
                  onChange={(event) => setNote(event.target.value)}
                  placeholder="Optional note"
                  rows="2"
                />
              </label>
              {withdrawals
                .filter((item) => item.status === "APPROVED")
                .slice(0, 3)
                .map((item) => (
                  <div key={item.id} className="withdrawal-short">
                    <span>
                      {item.partner?.name} · {money(item.amount)}
                    </span>
                    <button
                      onClick={() => runWithdrawalAction(item, "mark_paid")}
                      disabled={busy}
                    >
                      Record paid
                    </button>
                  </div>
                ))}
            </div>
          ) : selected ? (
            <div className="verify-panel-body">
              <div className="verify-detail">
                <span>Transaction reference</span>
                <strong>
                  {selected.providerTransactionId || "Not provided"}
                </strong>
                <span>Booking reference</span>
                <strong>{selected.bookingReference}</strong>
                <span>Amount</span>
                <strong>{money(selected.amount)}</strong>
                <span>Payment method</span>
                <strong>{selected.method}</strong>
              </div>
              {selected.proofUrl && (
                <a
                  className="proof-link"
                  href={selected.proofUrl}
                  target="_blank"
                  rel="noreferrer"
                >
                  Open uploaded payment proof ↗
                </a>
              )}
              <label className="finance-label">
                Provider check / custody reference
                <input
                  value={evidence}
                  onChange={(event) => setEvidence(event.target.value)}
                  placeholder="Required for verify or hold"
                />
              </label>
              <label className="finance-label">
                Admin review note
                <textarea
                  value={note}
                  onChange={(event) => setNote(event.target.value)}
                  placeholder="Optional audit note"
                  rows="2"
                />
              </label>
              <div className="finance-action-stack">
                {selected.status === "PENDING_VERIFICATION" && (
                  <>
                    <button
                      className="approve"
                      disabled={busy}
                      onClick={() => runPaymentAction("verify")}
                    >
                      ✓ Verify provider payment
                    </button>
                    <button
                      className="reject"
                      disabled={busy}
                      onClick={() => runPaymentAction("reject")}
                    >
                      × Reject payment
                    </button>
                  </>
                )}
                {selected.status === "VERIFIED" && (
                  <button
                    className="hold"
                    disabled
                    title="No approved provider adapter is configured"
                  >
                    Provider hold disabled
                  </button>
                )}
                {["HELD", "RELEASE_PENDING"].includes(selected.status) && (
                  <button
                    className="dispute"
                    disabled={busy}
                    onClick={() => runPaymentAction("dispute")}
                  >
                    Flag dispute
                  </button>
                )}
                <small>
                  Verification records an external provider check. A database
                  status does not hold, move, or release money.
                </small>
              </div>
            </div>
          ) : (
            <div className="verify-panel-body">
              <p className="finance-hint">
                Choose a saved payment record to inspect it. Provider
                integration is pending, so the dashboard will not claim a live
                payment or escrow.
              </p>
            </div>
          )}
        </aside>
      </div>

      <div className="payment-lower-grid">
        <section className="panel workflow-panel">
          <div className="finance-panel-head">
            <div>
              <h2>Payment workflow</h2>
              <p>Provider-confirmed stages only</p>
            </div>
            <span className="pending-chip">Integration pending</span>
          </div>
          <div className="workflow-steps">
            {[
              "Client booking",
              "Provider payment",
              "Admin verify",
              "Provider hold",
              "Service complete",
              "Both confirm",
              "Provider settlement",
              "Manual payout",
            ].map((step, index) => (
              <div className="workflow-step" key={step}>
                <i>{index + 1}</i>
                <span>{step}</span>
              </div>
            ))}
          </div>
          <p className="workflow-footnote">
            Partner discovery and booking requests are available. Payment,
            custody, and settlement remain disabled until an approved
            marketplace provider is integrated.
          </p>
        </section>
        <section className="panel earnings-panel">
          <div className="finance-panel-head">
            <div>
              <h2>Partner earnings</h2>
              <p>Calculated from saved payment records</p>
            </div>
          </div>
          <strong className="earnings-total">
            {money(overview?.totalEarnings)}
          </strong>
          <div className="earning-line">
            <span>Platform commission</span>
            <b>{money(overview?.platformCommission)}</b>
          </div>
          <div className="earning-line">
            <span>Awaiting withdrawal requests</span>
            <b>{overview?.withdrawalsPending ?? 0}</b>
          </div>
        </section>
        <section className="panel commission-panel">
          <div className="finance-panel-head">
            <div>
              <h2>Commission rules</h2>
              <p>Fixed business model</p>
            </div>
          </div>
          <div className="earning-line">
            <span>DateNexa commission</span>
            <b>10%</b>
          </div>
          <div className="earning-line">
            <span>Partner share</span>
            <b>90%</b>
          </div>
          <p className="finance-hint">
            For a ৳2,000 booking: ৳200 commission and ৳1,800 partner earnings.
            Values are fixed by the DateNexa model.
          </p>
        </section>
      </div>
    </div>
  );
}

function StatCard({ icon, label, value, tone }) {
  return (
    <article className={`payment-stat-card ${tone}`}>
      <span className="stat-symbol">{icon}</span>
      <div>
        <span>{label}</span>
        <strong>{value}</strong>
      </div>
    </article>
  );
}
function Status({ value }) {
  return (
    <span
      className={`payment-status status-${String(value || "").toLowerCase()}`}
    >
      {statusLabel(value)}
    </span>
  );
}
