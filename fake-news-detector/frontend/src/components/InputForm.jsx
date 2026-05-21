// InputForm.jsx — Textarea + submit button
import React from "react";

// Some sample headlines for quick testing
const SAMPLES = [
  "Scientists discover water on Mars, confirm findings with peer-reviewed study",
  "SHOCKING!!! Government HIDING cure for all diseases — share before DELETED!!!",
  "Parliament passes new budget bill after three rounds of committee review",
];

function InputForm({ text, setText, onSubmit, loading }) {
  const charCount = text.length;

  return (
    <div className="bg-white border-2 border-ink rounded-sm p-6 shadow-[4px_4px_0_#0f0f0f]">
      {/* Label */}
      <label className="block font-display text-lg font-bold mb-3 text-ink">
        Paste a news headline or article
      </label>

      {/* Textarea */}
      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="e.g. Scientists confirm that drinking coffee reduces risk of heart disease according to new study…"
        rows={5}
        maxLength={1000}
        className="w-full border-2 border-ink rounded-sm p-3 font-body text-sm text-ink bg-paper resize-none focus:ring-0 focus:border-ink placeholder:text-ink/30"
      />

      {/* Character count */}
      <p className="text-right text-xs text-ink/40 font-body mt-1">
        {charCount} / 1000 characters
      </p>

      {/* Try a sample */}
      <div className="mt-3 flex flex-wrap gap-2">
        <span className="text-xs text-ink/50 font-body self-center">Try a sample:</span>
        {SAMPLES.map((s, i) => (
          <button
            key={i}
            onClick={() => setText(s)}
            className="text-xs border border-ink/30 rounded-sm px-2 py-1 font-body text-ink/60 hover:bg-ink hover:text-paper transition-colors"
          >
            Sample {i + 1}
          </button>
        ))}
      </div>

      {/* Submit button */}
      <button
        onClick={onSubmit}
        disabled={loading || text.trim().length < 5}
        className={`mt-5 w-full font-display font-bold text-base py-3 rounded-sm border-2 border-ink transition-all
          ${loading || text.trim().length < 5
            ? "bg-ink/20 text-ink/40 cursor-not-allowed"
            : "bg-ink text-paper hover:bg-accent hover:border-accent cursor-pointer"
          }`}
      >
        {loading ? (
          <span className="flex items-center justify-center gap-2">
            {/* Spinner */}
            <svg className="animate-spin h-4 w-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" />
            </svg>
            Analyzing…
          </span>
        ) : (
          "Check Now →"
        )}
      </button>
    </div>
  );
}

export default InputForm;
