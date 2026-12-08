import { moneyFromPaisa } from "../../lib/index.js";

export default function TopUpReviewModal({
  reviewing,
  reviewForm,
  setReviewForm,
  busy,
  error,
  onClose,
  onSubmit,
}) {
  if (!reviewing) return null;
  const isApprove = reviewing.action === "approve";

  return (
    <div
      className="modal-backdrop"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget && !busy) onClose();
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
              {isApprove ? "Manual verification" : "Request review"}
            </p>
            <h2 id="review-topup-title">
              {isApprove ? "Enter amount received" : "Reject top-up"}
            </h2>
          </div>
          <button
            type="button"
            className="icon-button"
            aria-label="Close review"
            onClick={onClose}
          >
            ×
          </button>
        </header>
        {isApprove ? (
          <>
            <p className="finance-hint">
              Client requested {moneyFromPaisa(reviewing.item.amountPaisa)}. Enter the exact amount
              that arrived in your receiving account; only this amount will be credited.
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
                  setReviewForm({ ...reviewForm, amount: event.target.value })
                }
              />
            </label>
            <label className="settings-field">
              Transaction / verification reference
              <input
                value={reviewForm.reference}
                maxLength={160}
                onChange={(event) =>
                  setReviewForm({ ...reviewForm, reference: event.target.value })
                }
              />
            </label>
            <label className="confirm-row">
              <input
                type="checkbox"
                checked={reviewForm.confirmed}
                onChange={(event) =>
                  setReviewForm({ ...reviewForm, confirmed: event.target.checked })
                }
              />
              <span>
                I checked the receiving account and confirmed this amount was received.
              </span>
            </label>
          </>
        ) : (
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
        <form onSubmit={onSubmit} className="review-actions">
          <button
            type="button"
            className="secondary-button"
            disabled={busy}
            onClick={onClose}
          >
            Cancel
          </button>
          <button
            type="submit"
            className={isApprove ? "approve" : "reject"}
            disabled={busy || (isApprove && !reviewForm.confirmed)}
          >
            {busy
              ? "Saving…"
              : isApprove
                ? "Confirm & credit actual amount"
                : "Confirm rejection"}
          </button>
        </form>
      </section>
    </div>
  );
}
