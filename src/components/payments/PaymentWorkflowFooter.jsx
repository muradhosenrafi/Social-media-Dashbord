import { money } from "../../lib/index.js";

const WORKFLOW_STEPS = [
  "Client booking",
  "Provider payment",
  "Admin verify",
  "Provider hold",
  "Service complete",
  "Both confirm",
  "Provider settlement",
  "Manual payout",
];

export default function PaymentWorkflowFooter({ overview }) {
  return (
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
          {WORKFLOW_STEPS.map((step, index) => (
            <div className="workflow-step" key={step}>
              <i>{index + 1}</i>
              <span>{step}</span>
            </div>
          ))}
        </div>
        <p className="workflow-footnote">
          Partner discovery and booking requests are available. Payment, custody, and settlement
          remain disabled until an approved marketplace provider is integrated.
        </p>
      </section>
      <section className="panel earnings-panel">
        <div className="finance-panel-head">
          <div>
            <h2>Partner earnings</h2>
            <p>Calculated from saved payment records</p>
          </div>
        </div>
        <strong className="earnings-total">{money(overview?.totalEarnings)}</strong>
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
          For a ৳2,000 booking: ৳200 commission and ৳1,800 partner earnings. Values are fixed by
          the DateNexa model.
        </p>
      </section>
    </div>
  );
}
