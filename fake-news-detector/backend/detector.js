// detector.js — Simple rule-based NLP fake news detector
// This uses keyword analysis and writing-style heuristics.
// Easy to understand and extend for a college mini project!

// ─────────────────────────────────────────────
// FAKE NEWS SIGNAL WORDS & PATTERNS
// ─────────────────────────────────────────────

// Words that appear heavily in clickbait / fake news
const FAKE_KEYWORDS = [
  "shocking", "unbelievable", "you won't believe", "mind-blowing",
  "secret", "they don't want you to know", "exposed", "cover-up",
  "conspiracy", "hoax", "illuminati", "deep state", "new world order",
  "wake up", "sheeple", "100%", "miracle", "cure", "guaranteed",
  "no one is talking about", "share before deleted", "banned",
  "doctors hate", "one weird trick", "what they aren't telling you",
  "urgent", "breaking!!!", "bombshell", "explosive", "scandal",
  "goes viral", "you must see", "act now", "warning", "alert",
  "fabricated", "false flag", "staged", "crisis actor",
  "big pharma", "mainstream media lies", "fake media",
  "government hiding", "suppressed", "censored truth"
];

// Patterns that suggest sensationalism
const SENSATIONAL_PATTERNS = [
  /\b(BREAKING|URGENT|ALERT|EXCLUSIVE)\b/i,
  /[A-Z]{4,}/,          // Long ALL-CAPS words
  /!{2,}/,              // Multiple exclamation marks
  /\?{2,}/,             // Multiple question marks
  /\b\d{3,}%\b/,        // Impossible percentages like 300%
];

// ─────────────────────────────────────────────
// REAL NEWS SIGNAL WORDS & PATTERNS
// ─────────────────────────────────────────────

// Words typical of credible, well-sourced journalism
const REAL_KEYWORDS = [
  "according to", "researchers say", "study shows", "officials confirmed",
  "reported by", "sources say", "spokesperson said", "data suggests",
  "analysis shows", "survey found", "report indicates", "experts say",
  "announced", "published", "confirmed", "investigation", "statistics",
  "percent", "evidence", "peer-reviewed", "cited", "quoted",
  "ministry", "department", "committee", "parliament", "council",
  "university", "institute", "laboratory", "journal", "conference"
];

// ─────────────────────────────────────────────
// MAIN DETECTION FUNCTION
// ─────────────────────────────────────────────

/**
 * Analyzes text and returns a prediction object.
 * @param {string} text - The news text to analyze
 * @returns {{ prediction, confidence, explanation }}
 */
function detectFakeNews(text) {
  if (!text || text.trim().length === 0) {
    throw new Error("Text cannot be empty");
  }

  const lower = text.toLowerCase();

  // --- Count fake signals ---
  let fakeScore = 0;
  const fakeMatches = [];

  for (const keyword of FAKE_KEYWORDS) {
    if (lower.includes(keyword)) {
      fakeScore += 2;
      fakeMatches.push(keyword);
    }
  }

  for (const pattern of SENSATIONAL_PATTERNS) {
    if (pattern.test(text)) {
      fakeScore += 3;
    }
  }

  // Extra penalty for very short, vague text (often fake)
  const wordCount = text.trim().split(/\s+/).length;
  if (wordCount < 6) fakeScore += 2;

  // Penalty for lots of punctuation chaos
  const exclamationCount = (text.match(/!/g) || []).length;
  if (exclamationCount >= 3) fakeScore += 2;

  // --- Count real signals ---
  let realScore = 0;
  const realMatches = [];

  for (const keyword of REAL_KEYWORDS) {
    if (lower.includes(keyword)) {
      realScore += 2;
      realMatches.push(keyword);
    }
  }

  // Bonus for longer, detailed text (real news tends to be thorough)
  if (wordCount > 30) realScore += 2;
  if (wordCount > 60) realScore += 2;

  // --- Compute confidence ---
  const totalScore = fakeScore + realScore;
  let prediction, confidence, explanation;

  if (totalScore === 0) {
    // No clear signals either way — return neutral
    prediction = "Uncertain";
    confidence = 50;
    explanation =
      "No strong indicators were found. The text is too vague or neutral to classify confidently. Try a more detailed headline or article.";
  } else {
    const fakeRatio = fakeScore / totalScore;

    if (fakeRatio >= 0.6) {
      prediction = "Fake";
      // Map fakeRatio (0.6–1.0) to confidence (60–97)
      confidence = Math.round(60 + (fakeRatio - 0.6) * (97 - 60) / 0.4);
      confidence = Math.min(confidence, 97); // cap at 97 — nothing is ever 100%

      // Build explanation from what triggered it
      const triggers = [];
      if (fakeMatches.length > 0)
        triggers.push(`sensational words like "${fakeMatches.slice(0, 3).join('", "')}"`);
      if (exclamationCount >= 3)
        triggers.push("excessive exclamation marks");
      if (/[A-Z]{4,}/.test(text))
        triggers.push("excessive use of ALL-CAPS");
      if (wordCount < 6)
        triggers.push("very short and vague content");

      explanation =
        triggers.length > 0
          ? `This text shows signs of misinformation, including ${triggers.join(", ")}. These are common patterns in clickbait and fake news.`
          : "The text contains multiple red flags commonly associated with misinformation or clickbait content.";
    } else {
      prediction = "Real";
      const realRatio = realScore / totalScore;
      confidence = Math.round(60 + (realRatio - 0.6) * (97 - 60) / 0.4);
      confidence = Math.min(confidence, 97);

      const triggers = [];
      if (realMatches.length > 0)
        triggers.push(`credible language like "${realMatches.slice(0, 3).join('", "')}"`);
      if (wordCount > 30)
        triggers.push("sufficient detail and length");

      explanation =
        triggers.length > 0
          ? `The text uses journalistic language and credible indicators, including ${triggers.join(", ")}. This suggests it may be from a legitimate source.`
          : "The text follows patterns typical of legitimate news reporting.";
    }
  }

  return { prediction, confidence, explanation };
}

module.exports = { detectFakeNews };
