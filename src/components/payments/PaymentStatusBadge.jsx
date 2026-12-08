import { statusLabel } from "../../lib/index.js";

export default function PaymentStatusBadge({ value }) {
  return (
    <span className={`payment-status status-${String(value || "").toLowerCase()}`}>
      {statusLabel(value)}
    </span>
  );
}
