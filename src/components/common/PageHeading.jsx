export default function PageHeading({ eyebrow, title, description }) {
  return (
    <div className="page-heading">
      <div>
        <span className="eyebrow">{eyebrow}</span>
        <h1>{title}</h1>
        <p>{description}</p>
      </div>
      <span className="date-pill">◷ &nbsp; All time</span>
    </div>
  );
}
