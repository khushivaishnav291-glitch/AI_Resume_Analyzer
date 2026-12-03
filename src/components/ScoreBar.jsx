
function colorFor(value) {
  if (value == null) return "#9ca3af";
  if (value >= 75) return "#16a34a";
  if (value >= 50) return "#d97706";
  return "#dc2626";
}

export default function ScoreBar({ label, value }) {
  const score = typeof value === "number"
    ? Math.min(100, Math.max(0, value))
    : 0;

  const color = colorFor(value);

  return (
    <div className="score-bar">
      <div className="score-bar-head">
        <span>{label}</span>
        <strong style={{ color }}>
          {value == null ? "N/A" : `${score}%`}
        </strong>
      </div>

      <div
        className="score-bar-track"
        role="progressbar"
        aria-label={label}
        aria-valuenow={score}
        aria-valuemin="0"
        aria-valuemax="100"
      >
        <div
          className="score-bar-fill"
          style={{
            width: `${score}%`,
            background: color,
          }}
        />
      </div>

      <div className="score-bar-footer">
        <span>0</span>
        <span>100</span>
      </div>
    </div>
  );
}
