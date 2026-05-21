// App.jsx — Root component that wires everything together
import React, { useState } from "react";

import Header from "./components/Header";
import InputForm from "./components/InputForm";
import ResultCard from "./components/ResultCard";
import HistorySection from "./components/HistorySection";
import ErrorBanner from "./components/ErrorBanner";
import useHistory from "./hooks/useHistory";

// Backend API URL — change this if your backend runs on a different port
const API_URL = "http://localhost:5000/predict";

function App() {
  const [text, setText] = useState("");         // News text typed by user
  const [result, setResult] = useState(null);   // API result
  const [loading, setLoading] = useState(false);// Loading state
  const [error, setError] = useState("");        // Error message

  // History management via custom hook (reads/writes localStorage)
  const { history, addToHistory, removeFromHistory, clearHistory } = useHistory();

  /**
   * Called when the user clicks "Check Now"
   * Sends the text to the backend and sets the result.
   */
  const handleCheck = async () => {
    setError("");
    setResult(null);

    if (!text || text.trim().length < 5) {
      setError("Please enter at least a few words to analyze.");
      return;
    }

    setLoading(true);

    try {
      const response = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: text.trim() }),
      });

      // Handle non-200 responses
      if (!response.ok) {
        const errData = await response.json().catch(() => ({}));
        throw new Error(errData.error || `Server error: ${response.status}`);
      }

      const data = await response.json();
      setResult(data);

      // Save to history
      addToHistory(text.trim(), data);
    } catch (err) {
      // Network errors (e.g. backend not running)
      if (err.name === "TypeError" && err.message.includes("fetch")) {
        setError(
          "Cannot connect to the backend. Make sure the server is running on http://localhost:5000"
        );
      } else {
        setError(err.message || "Something went wrong. Please try again.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-paper">
      {/* Top nav */}
      <Header />

      {/* Main content */}
      <main className="max-w-3xl mx-auto px-4 py-10">
        {/* Hero text */}
        <div className="mb-8">
          <h2 className="font-display text-4xl sm:text-5xl font-extrabold text-ink leading-tight">
            Is this news <span className="text-accent">real</span>?
          </h2>
          <p className="font-body text-ink/50 mt-2 text-base">
            Paste any headline or article below — we'll analyze it with NLP.
          </p>
        </div>

        {/* Input section */}
        <InputForm
          text={text}
          setText={setText}
          onSubmit={handleCheck}
          loading={loading}
        />

        {/* Error banner */}
        <ErrorBanner message={error} />

        {/* Result card */}
        <ResultCard result={result} />

        {/* History section */}
        <HistorySection
          history={history}
          onRemove={removeFromHistory}
          onClear={clearHistory}
        />
      </main>

      {/* Footer */}
      <footer className="text-center py-6 text-xs font-body text-ink/30 border-t border-ink/10">
        Built with React + Node.js · For educational purposes only
      </footer>
    </div>
  );
}

export default App;
