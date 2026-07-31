// ─────────────────────────────────────────────────────────────────────────────
//  api.js  –  All HTTP calls to the AgriMind Express backend
// ─────────────────────────────────────────────────────────────────────────────
import axios from "axios";

const BASE = "/api"; // Vite proxies /api → http://localhost:5000

// ── Health check ──────────────────────────────────────────────────────────────
export async function healthCheck() {
  const { data } = await axios.get(`${BASE}/health`);
  return data;
}

// ── Prices ────────────────────────────────────────────────────────────────────
/** Fetch all crops summary (current, forecast) */
export async function fetchAllPrices() {
  const { data } = await axios.get(`${BASE}/prices`);
  return data.crops;
}

/** Fetch detailed history + forecast for one crop */
export async function fetchCropPrices(crop) {
  const { data } = await axios.get(`${BASE}/prices`, { params: { crop } });
  return data;
}

// ── Crop Recommendations ───────────────────────────────────────────────────────
/** POST farm params → returns ranked recommendations array */
export async function fetchRecommendations({ soil, season, rainfall, temp, region }) {
  const { data } = await axios.post(`${BASE}/recommend`, { soil, season, rainfall, temp, region });
  return data;
}

// ── AI Chat ───────────────────────────────────────────────────────────────────
/** POST conversation history → returns AI reply string */
export async function sendChatMessage(messages) {
  const { data } = await axios.post(`${BASE}/chat`, {
    messages: messages.map(m => ({ role: m.role === "ai" ? "assistant" : "user", content: m.text })),
  });
  return data.reply;
}

// ── Market Data ───────────────────────────────────────────────────────────────
export async function fetchMarketData() {
  const { data } = await axios.get(`${BASE}/market`);
  return data;
}
