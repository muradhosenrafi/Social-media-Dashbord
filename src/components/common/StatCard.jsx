export default function StatCard({ icon, label, value, tone }) {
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
