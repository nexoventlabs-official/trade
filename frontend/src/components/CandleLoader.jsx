export default function CandleLoader({ label }) {
  return (
    <div className="candle-stage">
      <div className="candle-wrapper" aria-hidden="true">
        <div className="candle-chart">
          {Array.from({ length: 18 }).map((_, i) => (
            <div className="candle" key={i} />
          ))}
        </div>
      </div>
      {label}
    </div>
  );
}

