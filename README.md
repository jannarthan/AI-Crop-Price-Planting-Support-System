# 🌾 AgriMind AI — Smart Agriculture Decision Support System

An AI-powered full-stack web application that helps Indian farmers make
data-driven decisions about crop selection, market prices, and planting schedules.

---

## 📁 Project Structure

```
agrimind/
├── backend/                  ← Node.js + Express API server
│   ├── server.js             ← Main server (all API routes)
│   ├── .env.example          ← Copy → .env and add your API key
│   └── package.json
│
├── frontend/                 ← React + Vite frontend
│   ├── index.html
│   ├── vite.config.js        ← Dev proxy: /api → localhost:5000
│   ├── tailwind.config.js
│   ├── postcss.config.js
│   ├── package.json
│   └── src/
│       ├── main.jsx          ← React entry point
│       ├── App.jsx           ← Root: header, nav, routing
│       ├── App.css           ← All component styles
│       ├── index.css         ← Global styles + Tailwind
│       ├── api.js            ← Axios calls to backend
│       ├── constants.js      ← Shared static data
│       └── pages/
│           ├── Dashboard.jsx
│           ├── CropAdvisor.jsx
│           ├── PriceForecast.jsx
│           ├── AIChat.jsx
│           ├── PlantingCalendar.jsx
│           └── MarketInsights.jsx
│
├── package.json              ← Root scripts for convenience
└── README.md
```

---

## 🚀 Setup & Running

### Step 1 — Clone / download the project

### Step 2 — Set up the Backend

```bash
cd backend
cp .env.example .env
# Open .env and add your Anthropic API key:
#   ANTHROPIC_API_KEY=sk-ant-...
npm install
npm run dev        # starts on http://localhost:5000
```

### Step 3 — Set up the Frontend (new terminal)

```bash
cd frontend
npm install
npm run dev        # starts on http://localhost:3000
```

### Step 4 — Open in browser

```
http://localhost:3000
```

The Vite dev server proxies all `/api/*` requests to the Express backend automatically.

---

## 🔑 API Key

Get your free Anthropic API key from:
👉 https://console.anthropic.com

Add it to `backend/.env`:
```
ANTHROPIC_API_KEY=sk-ant-api03-...
```

---

## 🌐 API Endpoints (Backend)

| Method | Route           | Description                        |
|--------|----------------|------------------------------------|
| GET    | /api/health    | Server health check                |
| GET    | /api/prices    | All crop prices summary            |
| GET    | /api/prices?crop=Wheat | Detailed price + forecast  |
| POST   | /api/recommend | Crop recommendations (ML scoring)  |
| POST   | /api/chat      | AI chat via Anthropic Claude API   |
| GET    | /api/market    | Mandi market prices table          |

---

## 🏗 Tech Stack

| Layer     | Technology                          |
|-----------|-------------------------------------|
| Frontend  | React 18, Vite, Recharts, Axios     |
| Styling   | Custom CSS + Tailwind utility classes |
| Backend   | Node.js, Express, dotenv, cors      |
| AI Engine | Anthropic Claude (claude-sonnet-4)  |
| Charts    | Recharts (AreaChart, LineChart, BarChart) |

---

## 📦 Production Build

```bash
# Build the frontend
cd frontend && npm run build
# Serve the dist/ folder with any static server or Nginx
# Keep backend running with: node server.js
```

---

## 🌟 Features

- **📊 Dashboard** — Live stats, farm alerts, price charts
- **🌱 Crop Advisor** — ML-based recommendations by soil/season/climate
- **💰 Price Forecast** — 6-month history + 4-month AI forecast per crop
- **🤖 AI Chat** — Claude-powered farming advisor (contextual Q&A)
- **📅 Planting Calendar** — Month-wise sowing/harvest schedule
- **📈 Market Insights** — Mandi prices vs MSP table + advisory

---

## 🌍 Environment Variables

| Variable        | Description                    | Default               |
|----------------|--------------------------------|-----------------------|
| ANTHROPIC_API_KEY | Your Anthropic API key      | (required)            |
| PORT           | Backend server port             | 5000                  |
| FRONTEND_URL   | CORS allowed origin             | http://localhost:3000 |

---

Made with 🌾 by a CSE (AI) Engineering Student
