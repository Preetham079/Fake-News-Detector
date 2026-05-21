// server.js — Express backend for Fake News Detector
// Handles the /predict API endpoint

require("dotenv").config(); // Load .env variables (like PORT)
const express = require("express");
const cors = require("cors");
const { detectFakeNews } = require("./detector");

const app = express();
const PORT = process.env.PORT || 5000;

// ─────────────────────────────────────────────
// MIDDLEWARE
// ─────────────────────────────────────────────

// Allow requests from the React frontend (CORS)
app.use(cors());

// Parse incoming JSON request bodies
app.use(express.json());

// ─────────────────────────────────────────────
// ROUTES
// ─────────────────────────────────────────────

// Health check — visit http://localhost:5000 to confirm server is running
app.get("/", (req, res) => {
  res.json({ message: "Fake News Detector API is running! 🚀" });
});

/**
 * POST /predict
 * Body: { "text": "some news headline or article" }
 * Returns: { prediction, confidence, explanation }
 */
app.post("/predict", (req, res) => {
  const { text } = req.body;

  // Validate input
  if (!text || typeof text !== "string" || text.trim().length === 0) {
    return res.status(400).json({
      error: "Please provide a non-empty 'text' field in the request body.",
    });
  }

  if (text.trim().length < 5) {
    return res.status(400).json({
      error: "Text is too short. Please enter at least a few words.",
    });
  }

  try {
    // Run the detection logic
    const result = detectFakeNews(text.trim());

    // Send back the result
    res.json(result);
  } catch (err) {
    console.error("Detection error:", err.message);
    res.status(500).json({ error: "Something went wrong. Please try again." });
  }
});

// ─────────────────────────────────────────────
// START SERVER
// ─────────────────────────────────────────────
app.listen(PORT, () => {
  console.log(`✅ Server running at http://localhost:${PORT}`);
});
