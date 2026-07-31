// pages/CropAdvisor.jsx – with Spice Crops
import { useState } from "react";
import { fetchRecommendations } from "../api";
import { SOIL_TYPES, SEASONS, REGIONS, CROP_DETAILS } from "../constants";

export default function CropAdvisor() {
  const [soil,    setSoil]    = useState("Laterite");
  const [season,  setSeason]  = useState("Kharif (Jun–Nov)");
  const [rainfall,setRainfall]= useState("1500");
  const [temp,    setTemp]    = useState("28");
  const [region,  setRegion]  = useState("Kerala");
  const [recs,    setRecs]    = useState(null);
  const [loading, setLoading] = useState(false);
  const [error,   setError]   = useState("");

  async function handleSubmit() {
    setLoading(true); setError("");
    try {
      const data = await fetchRecommendations({ soil, season, rainfall, temp, region });
      setRecs(data);
    } catch {
      setError("Failed to fetch recommendations. Is the backend running?");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="page-fade">
      <h1 className="section-title">🌱 AI Crop Advisor</h1>
      <p className="section-sub">Enter your farm details — now recommends high-value spice crops alongside staples.</p>

      <div className="card">
        <div className="card-title">🔬 Farm Parameters</div>
        <div className="form-grid">
          <div className="form-group">
            <label className="form-label">Soil Type</label>
            <select className="form-select" value={soil} onChange={e => setSoil(e.target.value)}>
              {SOIL_TYPES.map(s => <option key={s}>{s}</option>)}
            </select>
          </div>
          <div className="form-group">
            <label className="form-label">Season</label>
            <select className="form-select" value={season} onChange={e => setSeason(e.target.value)}>
              {SEASONS.map(s => <option key={s}>{s}</option>)}
            </select>
          </div>
          <div className="form-group">
            <label className="form-label">Annual Rainfall (mm)</label>
            <input className="form-input" type="number" value={rainfall} onChange={e => setRainfall(e.target.value)} placeholder="1200" />
          </div>
          <div className="form-group">
            <label className="form-label">Avg Temperature (°C)</label>
            <input className="form-input" type="number" value={temp} onChange={e => setTemp(e.target.value)} placeholder="28" />
          </div>
          <div className="form-group">
            <label className="form-label">Region / State</label>
            <select className="form-select" value={region} onChange={e => setRegion(e.target.value)}>
              {REGIONS.map(r => <option key={r}>{r}</option>)}
            </select>
          </div>
        </div>

        {/* Spice tip */}
        <div style={{ background:"rgba(245,164,30,.07)", border:"1px solid rgba(245,164,30,.2)", borderRadius:10, padding:"10px 14px", marginBottom:"1rem", fontSize:".8rem", color:"rgba(245,210,130,.75)" }}>
          💡 <strong style={{ color:"#f5a41e" }}>Spice Tip:</strong> Select Kerala / Karnataka + Laterite soil + High rainfall for premium spice crop recommendations like Black Pepper & Cardamom.
        </div>

        {error && <p style={{ color:"#e74c3c", fontSize:".85rem", marginBottom:"1rem" }}>{error}</p>}
        <button className="btn-primary" onClick={handleSubmit} disabled={loading}>
          {loading ? <><span className="spinner" /> Analyzing...</> : <><span>🧠</span> Get AI Recommendations</>}
        </button>
      </div>

      {recs && (
        <div className="card page-fade">
          <div className="card-title">🏆 Top Recommended Crops</div>
          <p style={{ fontSize:".82rem", color:"rgba(200,230,180,0.5)", marginBottom:"1.25rem" }}>
            Based on: <strong style={{color:"#7bc142"}}>{recs.params.soil} soil</strong> ·{" "}
            <strong style={{color:"#7bc142"}}>{recs.params.season}</strong> ·{" "}
            <strong style={{color:"#7bc142"}}>{recs.params.rainfall}mm</strong> ·{" "}
            <strong style={{color:"#7bc142"}}>{recs.params.temp}°C</strong> ·{" "}
            <strong style={{color:"#7bc142"}}>{recs.params.region}</strong>
          </p>
          <div className="rec-grid">
            {recs.recommendations.map((r, i) => {
              const isSpice = r.isSpice;
              return (
                <div className={`rec-card ${i === 0 ? (isSpice ? "spicetop" : "top") : ""}`} key={r.crop}>
                  <div className="rec-emoji">{r.emoji}</div>
                  <div className="rec-name" style={{ color: isSpice ? "#f5d090" : "#e8f0e8" }}>{r.crop}</div>
                  <div className="rec-season" style={{ color: isSpice ? "rgba(245,200,120,.5)" : "rgba(200,230,180,.45)" }}>
                    {r.season} Season
                  </div>
                  {isSpice && (
                    <div style={{ fontSize:".68rem", color:"#f5a41e", background:"rgba(245,164,30,.1)", border:"1px solid rgba(245,164,30,.2)", borderRadius:8, padding:"2px 8px", display:"inline-block", marginBottom:6 }}>
                      🌶 Premium Spice
                    </div>
                  )}
                  <div className="confidence-bar">
                    <div className={`confidence-fill ${isSpice ? "spice" : ""}`} style={{ width:`${r.confidence}%` }} />
                  </div>
                  <div className="confidence-label" style={{ color: isSpice ? "#f5a41e" : "#7bc142" }}>
                    {r.confidence}% match
                  </div>
                  <div className="rec-meta">
                    💧 Water: {r.water}<br />
                    💰 Profit: <strong style={{ color: isSpice ? "#f5a41e" : "#7bc142" }}>{r.profit}</strong><br />
                    ⏱ {r.duration}
                    {isSpice && r.unit && <><br />💵 Unit: {r.unit}</>}
                  </div>
                  {isSpice && r.note && (
                    <div style={{ marginTop:8, fontSize:".7rem", color:"rgba(245,200,120,.55)", borderTop:"1px solid rgba(245,164,30,.15)", paddingTop:6, fontStyle:"italic" }}>
                      {r.note}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
