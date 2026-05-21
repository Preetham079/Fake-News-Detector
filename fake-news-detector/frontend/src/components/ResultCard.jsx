// ResultCard.jsx — Displays the prediction result
import React from "react";

/**
 * Maps prediction string to color classes and emoji
 */
function getPredictionStyle(prediction) {
  if (prediction === "Fake") {
    return {
      bg: "bg-red-50",
      border: "border-accent",
      badge: "bg-accent text-white",
      bar: "bg-accent",
      emoji: "🚨",
      label: "FAKE NEWS",
    };
  }
  if (prediction === "Real") {
    return {
      bg: "bg-green-50",
      border: "border-safe",
      badge: "bg-safe text-white",
      bar: "bg-safe",
      emoji: "✅",
      label: "LIKELY REAL",
    };
  }
  // Uncertain
  return {
    bg: "bg-yellow-50",
    border: "border-warn",
    badge: "bg-warn text-white",
    bar: "bg-warn",
    emoji: "🤔",
    label: "UNCERTAIN",
  };
}

function ResultCard({ result }) {
  if (!result) return null;

  const { prediction, confidence, explanation } = result;
  const style = getPredictionStyle(prediction);

  return (
    <div
      className={`animate-slide-up border-2 ${style.border} ${style.bg} rounded-sm p-6 shadow-[4px_4px_0_#0f0f0f] mt-6`}
    >
      {/* Header row */}
      <div className="flex items-center justify-between flex-wrap gap-3 mb-5">
        <div className="flex items-center gap-3">
          <span className="text-3xl">{style.emoji}</span>
          <div>
            <p className="text-xs font-body text-ink/50 uppercase tracking-widest">
              Result
            </p>
            <h2 className="font-display text-2xl font-extrabold text-ink">
              {style.label}
            </h2>
          </div>
        </div>

        {/* Confidence badge */}
        <span
          className={`${style.badge} font-display font-bold text-lg px-4 py-1 rounded-sm`}
        >
          {confidence}% confident
        </span>
      </div>

      {/* Confidence bar */}
      <div className="mb-5">
        <div className="flex justify-between text-xs font-body text-ink/50 mb-1">
          <span>Confidence</span>
          <span>{confidence}%</span>
        </div>
        <div className="h-3 bg-ink/10 rounded-full overflow-hidden border border-ink/10">
          <div
            className={`h-full ${style.bar} confidence-bar rounded-full`}
            style={{ width: `${confidence}%` }}
          />
        </div>
      </div>

      {/* Explanation */}
      <div className="border-t-2 border-ink/10 pt-4">
        <p className="text-xs font-body text-ink/50 uppercase tracking-widest mb-1">
          Why?
        </p>
        <p className="font-body text-sm text-ink leading-relaxed">
          {explanation}
        </p>
      </div>

      {/* Disclaimer */}
      <p className="mt-4 text-xs text-ink/30 font-body">
        ⚠ This tool uses simple NLP heuristics and is meant for educational purposes only. Always verify news with trusted sources.
      </p>
    </div>
  );
}

export default ResultCard;
