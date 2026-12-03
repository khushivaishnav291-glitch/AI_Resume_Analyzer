
function colorFor(value) {
  if (value == null) return "#9ca3af";
  if (value >= 75) return "#16a34a";
  if (value >= 50) return "#d97706";
  return "#dc2626";
}

export default function ScoreBadge({ value, label }) {
  const score = typeof value === "number"
    ? Math.min(100, Math.max(0, value))
    : null;

  const color = colorFor(score);

  return (
    <div
      className="score-badge"
      style={{
        borderColor: `${color}55`,
        background: `${color}10`,
      }}
    >
      <span
        className="score-badge-value"
        style={{ color }}
      >
        {score === null ? "—" : `${score}%`}
      </span>

      {label && (
        <span className="score-badge-label">
          {label}
        </span>
      )}
    </div>
  );
}
