// HistorySection.jsx — Shows previous checks from localStorage
import React from "react";

/** Small colored badge for prediction */
function PredictionBadge({ prediction }) {
  const color =
    prediction === "Fake"
      ? "bg-accent text-white"
      : prediction === "Real"
      ? "bg-safe text-white"
      : "bg-warn text-white";

  return (
    <span className={`${color} text-xs font-body font-semibold px-2 py-0.5 rounded-sm`}>
      {prediction}
    </span>
  );
}

function HistorySection({ history, onRemove, onClear }) {
  if (history.length === 0) {
    return (
      <div className="mt-8 text-center py-8 border-2 border-dashed border-ink/20 rounded-sm">
        <p className="text-ink/40 font-body text-sm">No checks yet. Your history will appear here.</p>
      </div>
    );
  }

  return (
    <div className="mt-8 animate-fade-in">
      {/* Section header */}
      <div className="flex items-center justify-between mb-4">
        <h2 className="font-display text-lg font-bold text-ink">
          Recent Checks
          <span className="ml-2 text-sm font-body text-ink/40">({history.length})</span>
        </h2>
        <button
          onClick={onClear}
          className="text-xs font-body text-ink/40 hover:text-accent transition-colors underline underline-offset-2"
        >
          Clear all
        </button>
      </div>

      {/* History cards */}
      <div className="flex flex-col gap-3">
        {history.map((item) => (
          <div
            key={item.id}
            className="history-card bg-white border-2 border-ink rounded-sm p-4 shadow-[2px_2px_0_#0f0f0f] relative"
          >
            {/* Delete button */}
            <button
              onClick={() => onRemove(item.id)}
              title="Remove"
              className="absolute top-3 right-3 text-ink/20 hover:text-accent transition-colors text-lg leading-none"
            >
              ×
            </button>

            {/* Top row: prediction badge + confidence + time */}
            <div className="flex items-center gap-2 flex-wrap mb-2 pr-6">
              <PredictionBadge prediction={item.prediction} />
              <span className="text-xs font-body text-ink/50">
                {item.confidence}% confidence
              </span>
              <span className="text-xs font-body text-ink/30 ml-auto hidden sm:block">
                {item.checkedAt}
              </span>
            </div>

            {/* Snippet of the checked text */}
            <p className="text-sm font-body text-ink leading-snug">
              {item.text}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default HistorySection;
