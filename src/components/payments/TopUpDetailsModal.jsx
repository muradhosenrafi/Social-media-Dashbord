import { moneyFromPaisa } from "../../lib/index.js";

function buildDetails(item) {
  return [
    ["Client", item.client?.name || item.client?.username || "Client"],
    ["Amount (BDT)", moneyFromPaisa(item.amountPaisa)],
    ["Payment method", item.method],
    ["Sender number / account", item.senderNumber],
    ["Transaction ID / reference", item.transactionReference],
    ["Booking", item.bookingReference || "Wallet top-up"],
    [
      "Submitted",
      item.createdAt ? new Date(item.createdAt).toLocaleString("en-BD") : "—",
    ],
  ].filter(([, value]) => value);
}

export default function TopUpDetailsModal({ item, copied, onCopy, onClose }) {
  if (!item) return null;
  const rows = buildDetails(item);

  return (
    <div
      className="modal-backdrop"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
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
            onClick={onClose}
          >
            ×
          </button>
        </header>
        <div className="detail-list">
          {rows.map(([label, value]) => (
            <div className="detail-row" key={label}>
              <div>
                <span>{label}</span>
                <strong>{value}</strong>
              </div>
              <button
                type="button"
                className="secondary-button"
                onClick={() => onCopy(value, label)}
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
            onCopy(
              rows.map(([label, value]) => `${label}: ${value}`).join("\n"),
              "all",
            )
          }
        >
          {copied === "all" ? "Copied all details" : "Copy all details"}
        </button>
      </section>
    </div>
  );
}
