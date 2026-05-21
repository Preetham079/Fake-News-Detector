// useHistory.js — Custom hook for managing check history in localStorage
import { useState, useEffect } from "react";

const STORAGE_KEY = "factcheck_history";
const MAX_HISTORY = 10; // Keep only the last 10 checks

/**
 * Custom hook that reads/writes history to localStorage.
 * Returns the history array and helper functions.
 */
function useHistory() {
  // Initialize state from localStorage (if any)
  const [history, setHistory] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // Whenever history changes, save it to localStorage
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(history));
    } catch {
      // localStorage might be full or blocked — silently ignore
    }
  }, [history]);

  /**
   * Add a new check result to the top of the history list.
   * @param {string} text - The news text that was checked
   * @param {object} result - { prediction, confidence, explanation }
   */
  const addToHistory = (text, result) => {
    const entry = {
      id: Date.now(), // unique ID based on timestamp
      text: text.length > 120 ? text.slice(0, 120) + "…" : text,
      prediction: result.prediction,
      confidence: result.confidence,
      explanation: result.explanation,
      checkedAt: new Date().toLocaleString(),
    };

    // Add to front, keep only last MAX_HISTORY entries
    setHistory((prev) => [entry, ...prev].slice(0, MAX_HISTORY));
  };

  /** Remove a single entry from history */
  const removeFromHistory = (id) => {
    setHistory((prev) => prev.filter((item) => item.id !== id));
  };

  /** Clear all history */
  const clearHistory = () => setHistory([]);

  return { history, addToHistory, removeFromHistory, clearHistory };
}

export default useHistory;
