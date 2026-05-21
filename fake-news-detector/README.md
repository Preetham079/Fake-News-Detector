# 📰 FactCheck — Fake News Detector

A beginner-friendly full-stack mini project that uses **React** + **Node.js/Express** to detect whether a news headline or article is likely **Fake** or **Real** using simple NLP (Natural Language Processing) heuristics.

---

## 📁 Folder Structure

```
fake-news-detector/
├── backend/
│   ├── server.js          ← Express API server
│   ├── detector.js        ← NLP detection logic
│   ├── .env               ← Environment variables (PORT)
│   └── package.json
│
└── frontend/
    ├── public/
    │   └── index.html
    ├── src/
    │   ├── components/
    │   │   ├── Header.jsx
    │   │   ├── InputForm.jsx
    │   │   ├── ResultCard.jsx
    │   │   ├── HistorySection.jsx
    │   │   └── ErrorBanner.jsx
    │   ├── hooks/
    │   │   └── useHistory.js  ← localStorage custom hook
    │   ├── App.jsx
    │   ├── index.js
    │   └── index.css
    ├── tailwind.config.js
    ├── postcss.config.js
    └── package.json
```

---

## 🚀 Setup & Run Instructions

### Prerequisites
- **Node.js** v18 or higher → [Download here](https://nodejs.org/)
- **npm** (comes with Node.js)

---

### Step 1 — Clone / Download the project
```bash
# If cloned from Git:
cd fake-news-detector
```

---

### Step 2 — Start the Backend

```bash
cd backend
npm install
npm start
```

You should see:
```
✅ Server running at http://localhost:5000
```

To run in watch mode (auto-restarts on changes):
```bash
npm run dev
```

---

### Step 3 — Start the Frontend

Open a **new terminal window**, then:

```bash
cd frontend
npm install
npm start
```

This opens the app at **http://localhost:3000** in your browser.

---

## 🔌 API Reference

### `POST /predict`

**URL:** `http://localhost:5000/predict`

**Request body:**
```json
{
  "text": "Scientists discover water on Mars, confirm findings"
}
```

**Response:**
```json
{
  "prediction": "Real",
  "confidence": 78,
  "explanation": "The text uses journalistic language and credible indicators..."
}
```

| Field | Type | Values |
|-------|------|--------|
| `prediction` | string | `"Fake"`, `"Real"`, `"Uncertain"` |
| `confidence` | number | 0–100 |
| `explanation` | string | Short human-readable reason |

---

## 🧠 How the Detection Works

The backend (`detector.js`) uses a **rule-based NLP approach**:

1. **Fake signals** — checks for sensational keywords (`"shocking"`, `"exposed"`, `"they don't want you to know"`), ALL-CAPS words, multiple exclamation marks, etc.

2. **Real signals** — checks for journalistic language (`"according to"`, `"researchers say"`, `"study shows"`), proper length, and attribution words.

3. **Scoring** — fake and real scores are computed, and a confidence percentage is derived from their ratio.

This is intentionally simple so you can read, understand, and extend it easily!

---

## ✨ Features

- 📝 Paste any headline or article text
- 🔍 Instant Fake / Real / Uncertain classification
- 📊 Confidence score with animated progress bar
- 💬 Short explanation of why the result was given
- 🕘 History of past checks (saved in localStorage)
- 📱 Fully responsive — works on mobile and desktop
- ⚡ Loading and error states handled gracefully
- 🧪 Sample headlines to try instantly

---

## 🛠 Tech Stack

| Layer | Tech |
|-------|------|
| Frontend | React 18, Tailwind CSS, Custom Hooks |
| Backend | Node.js, Express, CORS, dotenv |
| Storage | Browser localStorage (no database needed) |
| NLP | Rule-based keyword + pattern matching |

---

## 📌 Notes

- The detection is **educational** and not production-grade. It uses keyword heuristics, not a trained ML model.
- For a college mini project, you can extend it with a simple ML model using `brain.js` or a Python FastAPI backend with `scikit-learn`.
- The history is stored in **localStorage** — it resets if you clear browser data.

---

## 🧑‍💻 Author

Made as a college mini project. Feel free to extend and improve!
