import { money } from "../../lib/index.js";

export default function PaymentReviewSidebar({
  tab,
  selected,
  withdrawals,
  evidence,
  setEvidence,
  note,
  setNote,
  busy,
  onRunPaymentAction,
  onRunWithdrawalAction,
}) {
  return (
    <aside className="panel verify-panel">
      <div className="verify-panel-head">
        <span>⬡</span>
        <div>
          <h2>{tab === "withdrawals" ? "Manual payout" : "Review payment"}</h2>
          <p>All changes are recorded in admin activity.</p>
        </div>
      </div>
      {tab === "withdrawals" ? (
        <div className="verify-panel-body">
          <p className="finance-hint">
            Approve reserves the partner’s available wallet balance. Then send the payout manually
            to the destination shown in the table and use “Record payout” with the real transfer
            reference. Rejecting returns the reserved amount to their available balance.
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
                  onClick={() => onRunWithdrawalAction(item, "mark_paid")}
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
            <strong>{selected.providerTransactionId || "Not provided"}</strong>
            <span>Booking reference</span>
            <strong>{selected.bookingReference}</strong>
            {selected.postTitle && <><span>Post title</span><strong>{selected.postTitle}</strong></>}
            <span>Partner</span>
            <strong>{selected.partner?.name || "—"}</strong>
            <span>Completion confirmations</span>
            <strong>Client {selected.clientConfirmedAt ? "✓" : "pending"} · Partner {selected.partnerConfirmedAt ? "✓" : "pending"}</strong>
            <span>Amount</span>
            <strong>{money(selected.amount)}</strong>
            {selected.refundReason && <><span>{selected.refundInitiatedBy ? "Admin refund reason" : "Member refund reason"}</span><strong className="refund-reason">{selected.refundReason}</strong></>}
            {selected.refundRequestedAt && <><span>Refund requested</span><strong>{new Date(selected.refundRequestedAt).toLocaleString()}</strong></>}
            {selected.refundAmount > 0 && <><span>Amount returned</span><strong>{money(selected.refundAmount)}</strong><span>10% retained</span><strong>{money(selected.refundFeeAmount)}</strong></>}
            <span>Payment method</span>
            <strong>{selected.method}</strong>
          </div>
          {selected.proofUrl && (
            <a className="proof-link" href={selected.proofUrl} target="_blank" rel="noreferrer">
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
              placeholder={selected.status === "REFUND_PENDING" ? "Required: explain your refund decision" : ["VERIFIED", "HELD", "RELEASE_PENDING", "DISPUTED", "RELEASED"].includes(selected.status) ? "Required for refund: enter the reason / admin note" : "Optional audit note"}
              rows="2"
            />
          </label>
          <div className="finance-action-stack">
            {selected.status === "REFUND_PENDING" && !(selected.clientConfirmedAt && selected.partnerConfirmedAt) && (
              <>
                <p className="finance-hint">Approve returns 90% of the original payment to the payer's main wallet. The other 10% is retained.</p>
                <button className="approve" disabled={busy || !note.trim()} onClick={() => onRunPaymentAction("refund_approve")}>✓ Approve refund</button>
                <button className="reject" disabled={busy || !note.trim()} onClick={() => onRunPaymentAction("refund_reject")}>× Reject refund</button>
              </>
            )}
            {["HELD", "DISPUTED", "RELEASE_PENDING"].includes(selected.status) && selected.provider === "datenexa_wallet" && !(selected.clientConfirmedAt && selected.partnerConfirmedAt) && (
              <>
                <p className="finance-hint">Admin can refund directly without a member request or Support ticket. 90% goes to the payer's main wallet; 10% is retained.</p>
                <button className="reject" disabled={busy || note.trim().length < 5} onClick={() => onRunPaymentAction("refund_issue")}>↩ Refund 90% to main balance</button>
              </>
            )}
            {selected.status === "PENDING_VERIFICATION" && (
              <>
                <button
                  className="approve"
                  disabled={busy}
                  onClick={() => onRunPaymentAction("verify")}
                >
                  ✓ Verify provider payment
                </button>
                <button
                  className="reject"
                  disabled={busy}
                  onClick={() => onRunPaymentAction("reject")}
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
                onClick={() => onRunPaymentAction("dispute")}
              >
                Flag dispute
              </button>
            )}
            {selected.status === "DISPUTED" && selected.provider === "datenexa_wallet" && (
              <button
                className="hold"
                disabled={busy || !note.trim()}
                onClick={() => onRunPaymentAction("return_to_hold")}
                title={!note.trim() ? "Enter an Admin review note first" : "Restore the verified wallet reserve to HELD"}
              >
                Return to hold
              </button>
            )}
            <small>
              {selected.provider === "datenexa_wallet"
                ? "This is a DateNexa wallet reserve. Disputes pause release for Admin review; confirm both parties' completion timestamps before closing a case."
                : "Verification records an external provider check. A database status does not hold, move, or release provider funds."}
            </small>
          </div>
        </div>
      ) : (
        <div className="verify-panel-body">
          <p className="finance-hint">
            Choose a saved payment record to inspect it. Provider integration is pending, so the
            dashboard will not claim a live payment or escrow.
          </p>
        </div>
      )}
    </aside>
  );
}
