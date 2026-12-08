import { useEffect, useState } from "react";
import { api, apiMessage, moneyFromPaisa } from "../lib/index.js";
import { TopUpDetailsModal, TopUpReviewModal } from "../components/payments/index.js";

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
          ? `${moneyFromPaisa(verifiedAmountPaisa)} received and credited to the client wallet.`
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
      setError("Could not copy automatically. Select the text in the details popup and copy it.");
    }
  }

  return (
    <section className="panel" style={{ padding: 24 }}>
      <div className="finance-panel-head">
        <div>
          <h2>Manual wallet top-ups</h2>
          <p>
            Open a request to review and copy the client’s transfer details. Verify the actual
            amount you received before crediting.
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
                    <button type="button" className="link-button" onClick={() => setSelected(item)}>
                      {item.client?.name || item.client?.username || "Client"}
                    </button>
                  </td>
                  <td>
                    <button type="button" className="link-button" onClick={() => setSelected(item)}>
                      <strong>{item.bookingReference || "Wallet top-up"}</strong>
                    </button>
                  </td>
                  <td>
                    <button type="button" className="link-button" onClick={() => setSelected(item)}>
                      {moneyFromPaisa(item.amountPaisa)}
                    </button>
                  </td>
                  <td>
                    <button type="button" className="link-button" onClick={() => setSelected(item)}>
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
                      <button className="approve" disabled={busy} onClick={() => openReview(item, "approve")}>
                        Verify & credit
                      </button>
                      <button className="reject" disabled={busy} onClick={() => openReview(item, "reject")}>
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
      <TopUpDetailsModal item={selected} copied={copied} onCopy={copy} onClose={() => setSelected(null)} />
      <TopUpReviewModal
        reviewing={reviewing}
        reviewForm={reviewForm}
        setReviewForm={setReviewForm}
        busy={busy}
        error={error}
        onClose={() => setReviewing(null)}
        onSubmit={review}
      />
    </section>
  );
}
