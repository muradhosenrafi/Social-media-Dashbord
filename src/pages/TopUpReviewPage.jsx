import { useEffect, useState } from "react";
import { api, apiMessage } from "../lib/index.js";

const money = (paisa) =>
  `৳${(Number(paisa || 0) / 100).toLocaleString("en-BD", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

export default function TopUpReviewPage() {
  const [items, setItems] = useState([]);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [reload, setReload] = useState(0);
  const [selected, setSelected] = useState(null);
  const [reviewing, setReviewing] = useState(null);
  const [reviewForm, setReviewForm] = useState({
    amount: "",
    reference: "",
    reason: "",
    confirmed: false,
  });
  const [copied, setCopied] = useState("");
  useEffect(() => {
    let active = true;
    api("/api/admin/topups?status=pending")
      .then((data) => {
        if (active) setItems(data.topUps || []);
      })
      .catch((err) => {
        if (active) setError(apiMessage(err));
      });
    return () => {
      active = false;
    };
  }, [reload]);

  function openReview(item, action) {
    setReviewForm({
      amount: (item.amountPaisa / 100).toFixed(2),
      reference: item.transactionReference || "",
      reason: "",
      confirmed: false,
    });
    setReviewing({ item, action });
    setError("");
  }

  async function review(event) {
    event.preventDefault();
    const { item, action } = reviewing || {};
    if (!item) return;
    const reason =
      action === "approve"
        ? "Admin checked the receiving account and confirmed the actual transfer amount."
        : reviewForm.reason.trim();
    const evidenceReference = reviewForm.reference.trim();
    const actual = Number(reviewForm.amount);
    const verifiedAmountPaisa = Math.round(actual * 100);
    if (
      action === "approve" &&
      (!reviewForm.confirmed ||
        !Number.isFinite(actual) ||
        actual < 1 ||
        actual > 1000000 ||
        verifiedAmountPaisa !== actual * 100 ||
        !evidenceReference)
    ) {
      setError(
        "Confirm the payment was received, enter the actual amount, and check the transaction reference.",
      );
      return;
    }
    if (action === "reject" && !reason) {
      setError("Enter a reason for rejecting this request.");
      return;
    }
    setBusy(true);
    setError("");
    setNotice("");
    try {
      await api(`/api/admin/topups/${item.id}/review`, {
        method: "PATCH",
        headers: { "Idempotency-Key": crypto.randomUUID() },
        body: JSON.stringify({
          action,
          evidenceReference,
          reason,
          verifiedExternally: action === "approve",
          verifiedAmountPaisa,
        }),
      });
      setNotice(
        action === "approve"
          ? `${money(verifiedAmountPaisa)} received and credited to the client wallet.`
          : "Top-up request rejected.",
      );
      setReviewing(null);
      setReload((value) => value + 1);
    } catch (err) {
      setError(apiMessage(err));
    } finally {
      setBusy(false);
    }
  }

  async function copy(value, label) {
    if (!value) return;
    try {
      await navigator.clipboard.writeText(String(value));
      setCopied(label);
      window.setTimeout(() => setCopied(""), 1600);
    } catch {
      setError(
        "Could not copy automatically. Select the text in the details popup and copy it.",
      );
    }
  }

  const topUpDetails = (item) =>
    [
      ["Client", item.client?.name || item.client?.username || "Client"],
      ["Amount (BDT)", money(item.amountPaisa)],
      ["Payment method", item.method],
      ["Sender number / account", item.senderNumber],
      ["Transaction ID / reference", item.transactionReference],
      ["Booking", item.bookingReference || "Wallet top-up"],
      [
        "Submitted",
        item.createdAt ? new Date(item.createdAt).toLocaleString("en-BD") : "—",
      ],
    ].filter(([, value]) => value);

  return (
    <section className="panel" style={{ padding: 24 }}>
      <div className="finance-panel-head">
        <div>
          <h2>Manual wallet top-ups</h2>
          <p>
            Open a request to review and copy the client’s transfer details.
            Verify the actual amount you received before crediting.
          </p>
        </div>
      </div>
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
      {items.length === 0 ? (
        <p className="finance-empty">No top-up requests are pending review.</p>
      ) : (
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>CLIENT</th>
                <th>TYPE</th>
                <th>REQUESTED AMOUNT</th>
                <th>METHOD / REFERENCE</th>
                <th>PROOF</th>
                <th>DECISION</th>
              </tr>
            </thead>
            <tbody>
              {items.map((item) => (
                <tr key={item.id}>
                  <td>
                    <button
                      type="button"
                      className="link-button"
                      onClick={() => setSelected(item)}
                    >
                      {item.client?.name || item.client?.username || "Client"}
                    </button>
                  </td>
                  <td>
                    <button
                      type="button"
                      className="link-button"
                      onClick={() => setSelected(item)}
                    >
                      <strong>
                        {item.bookingReference || "Wallet top-up"}
                      </strong>
                    </button>
                  </td>
                  <td>
                    <button
                      type="button"
                      className="link-button"
                      onClick={() => setSelected(item)}
                    >
                      {money(item.amountPaisa)}
                    </button>
                  </td>
                  <td>
                    <button
                      type="button"
                      className="link-button"
                      onClick={() => setSelected(item)}
                    >
                      {item.method}
                      <br />
                      <small>
                        {item.transactionReference}
                        {item.senderNumber ? ` · ${item.senderNumber}` : ""}
                      </small>
                      <br />
                      <small>View & copy details</small>
                    </button>
                  </td>
                  <td>
                    {item.proofUrl ? (
                      <a href={item.proofUrl} target="_blank" rel="noreferrer">
                        Open proof ↗
                      </a>
                    ) : (
                      <span>Not provided</span>
                    )}
                  </td>
                  <td>
                    <div className="finance-actions">
                      <button
                        className="approve"
                        disabled={busy}
                        onClick={() => openReview(item, "approve")}
                      >
                        Verify & credit
                      </button>
                      <button
                        className="reject"
                        disabled={busy}
                        onClick={() => openReview(item, "reject")}
                      >
                        Reject
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      {selected && (
        <div
          className="modal-backdrop"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setSelected(null);
          }}
        >
          <section
            className="modal-card"
            role="dialog"
            aria-modal="true"
            aria-labelledby="topup-details-title"
          >
            <header className="modal-header">
              <div>
                <p className="eyebrow">Manual wallet top-up</p>
                <h2 id="topup-details-title">Transfer details</h2>
              </div>
              <button
                type="button"
                className="icon-button"
                aria-label="Close details"
                onClick={() => setSelected(null)}
              >
                ×
              </button>
            </header>
            <div className="detail-list">
              {topUpDetails(selected).map(([label, value]) => (
                <div className="detail-row" key={label}>
                  <div>
                    <span>{label}</span>
                    <strong>{value}</strong>
                  </div>
                  <button
                    type="button"
                    className="secondary-button"
                    onClick={() => copy(value, label)}
                  >
                    {copied === label ? "Copied" : "Copy"}
                  </button>
                </div>
              ))}
            </div>
            <button
              type="button"
              className="primary-button"
              onClick={() =>
                copy(
                  topUpDetails(selected)
                    .map(([label, value]) => `${label}: ${value}`)
                    .join("\n"),
                  "all",
                )
              }
            >
              {copied === "all" ? "Copied all details" : "Copy all details"}
            </button>
          </section>
        </div>
      )}
      {reviewing && (
        <div
          className="modal-backdrop"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget && !busy)
              setReviewing(null);
          }}
        >
          <section
            className="modal-card"
            role="dialog"
            aria-modal="true"
            aria-labelledby="review-topup-title"
          >
            <header className="modal-header">
              <div>
                <p className="eyebrow">
                  {reviewing.action === "approve"
                    ? "Manual verification"
                    : "Request review"}
                </p>
                <h2 id="review-topup-title">
                  {reviewing.action === "approve"
                    ? "Enter amount received"
                    : "Reject top-up"}
                </h2>
              </div>
              <button
                type="button"
                className="icon-button"
                aria-label="Close review"
                onClick={() => setReviewing(null)}
              >
                ×
              </button>
            </header>
            {reviewing.action === "approve" && (
              <>
                <p className="finance-hint">
                  Client requested {money(reviewing.item.amountPaisa)}. Enter
                  the exact amount that arrived in your receiving account; only
                  this amount will be credited.
                </p>
                <label className="settings-field">
                  Actual amount received (BDT)
                  <input
                    type="number"
                    min="1"
                    max="1000000"
                    step="0.01"
                    value={reviewForm.amount}
                    onChange={(event) =>
                      setReviewForm({
                        ...reviewForm,
                        amount: event.target.value,
                      })
                    }
                  />
                </label>
                <label className="settings-field">
                  Transaction / verification reference
                  <input
                    value={reviewForm.reference}
                    maxLength={160}
                    onChange={(event) =>
                      setReviewForm({
                        ...reviewForm,
                        reference: event.target.value,
                      })
                    }
                  />
                </label>
                <label className="confirm-row">
                  <input
                    type="checkbox"
                    checked={reviewForm.confirmed}
                    onChange={(event) =>
                      setReviewForm({
                        ...reviewForm,
                        confirmed: event.target.checked,
                      })
                    }
                  />
                  <span>
                    I checked the receiving account and confirmed this amount
                    was received.
                  </span>
                </label>
              </>
            )}
            {reviewing.action === "reject" && (
              <label className="settings-field">
                Reason for rejection
                <textarea
                  value={reviewForm.reason}
                  maxLength={1000}
                  onChange={(event) =>
                    setReviewForm({ ...reviewForm, reason: event.target.value })
                  }
                />
              </label>
            )}
            {error && (
              <div className="form-message error" role="alert">
                {error}
              </div>
            )}
            <form onSubmit={review} className="review-actions">
              <button
                type="button"
                className="secondary-button"
                disabled={busy}
                onClick={() => setReviewing(null)}
              >
                Cancel
              </button>
              <button
                type="submit"
                className={
                  reviewing.action === "approve" ? "approve" : "reject"
                }
                disabled={
                  busy ||
                  (reviewing.action === "approve" && !reviewForm.confirmed)
                }
              >
                {busy
                  ? "Saving…"
                  : reviewing.action === "approve"
                    ? "Confirm & credit actual amount"
                    : "Confirm rejection"}
              </button>
            </form>
          </section>
        </div>
      )}
    </section>
  );
}
