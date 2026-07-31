// pages/PriceForecast.jsx – Staples + Spice Crops
import { useState, useEffect } from "react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";
import { fetchCropPrices } from "../api";
import { STAPLE_CROPS, SPICE_CROPS, CROP_DETAILS } from "../constants";

export default function PriceForecast() {
  const [selectedCrop, setSelectedCrop] = useState("Wheat");
  const [cropData,     setCropData]     = useState(null);
  const [loading,      setLoading]      = useState(false);

  useEffect(() => {
    async function load() {
      setLoading(true);
      try { setCropData(await fetchCropPrices(selectedCrop)); }
      catch { setCropData(null); }
      finally { setLoading(false); }
    }
    load();
  }, [selectedCrop]);

  const history  = cropData?.history  || [];
  const forecast = cropData?.forecast || [];
  const details  = cropData?.details  || CROP_DETAILS[selectedCrop] || {};
  const isSpice  = details.isSpice;

  const currentPrice = history.at(-1)?.p || 0;
  const prevPrice    = history.at(-2)?.p || 0;
  const priceChange  = prevPrice ? (((currentPrice - prevPrice) / prevPrice) * 100).toFixed(1) : "0";
  const futurePrice  = forecast.at(-1)?.p || 0;
  const bullish      = futurePrice >= currentPrice;

  const HIST_MONTHS = ["Oct","Nov","Dec","Jan","Feb","Mar"];
  const FORE_MONTHS = ["Apr","May","Jun","Jul"];

  const chartData = [
    ...history.map((d, i) => ({ month: HIST_MONTHS[i] || d.m, historical: d.p })),
    { month: HIST_MONTHS[5], historical: currentPrice, forecast: currentPrice },
    ...forecast.map((d, i) => ({ month: FORE_MONTHS[i] || d.m, forecast: d.p })),
  ];

  const accentColor = isSpice ? "#f5a41e" : "#7bc142";
  const foreColor   = "#f5c842";

  return (
    <div className="page-fade">
      <h1 className="section-title">💰 Crop Price Forecast</h1>
      <p className="section-sub">Historical + AI-projected forecasts (₹/quintal for staples · ₹/kg or ₹/gram for spices).</p>

      {/* Staple chips */}
      <div style={{ marginBottom:".5rem", fontSize:".7rem", color:"rgba(200,230,180,.4)", letterSpacing:".06em" }}>STAPLE CROPS</div>
      <div className="crop-selector" style={{ marginBottom:".75rem" }}>
        {STAPLE_CROPS.map(c => (
          <button key={c} className={`crop-chip ${selectedCrop === c ? "selected" : ""}`}
            onClick={() => setSelectedCrop(c)}>
            {CROP_DETAILS[c]?.emoji} {c}
          </button>
        ))}
      </div>

      {/* Spice chips */}
      <div style={{ marginBottom:".5rem", fontSize:".7rem", color:"rgba(245,164,30,.5)", letterSpacing:".06em" }}>🌶 PREMIUM SPICE CROPS</div>
      <div className="crop-selector">
        {SPICE_CROPS.map(c => (
          <button key={c}
            className={`crop-chip ${selectedCrop === c ? "selected" : ""}`}
            style={selectedCrop === c
              ? { background:"rgba(245,164,30,.15)", borderColor:"#f5a41e", color:"#f5a41e", fontWeight:600 }
              : { borderColor:"rgba(245,164,30,.2)", color:"rgba(245,200,130,.65)" }}
            onClick={() => setSelectedCrop(c)}>
            {CROP_DETAILS[c]?.emoji} {c}
          </button>
        ))}
      </div>

      {loading ? (
        <div style={{ textAlign:"center", padding:"3rem", color:"rgba(200,230,180,.4)" }}>
          <span className="spinner" style={{ width:28, height:28 }} />
          <p style={{ marginTop:"1rem" }}>Loading price data…</p>
        </div>
      ) : (
        <>
          {/* Spice info banner */}
          {isSpice && details.note && (
            <div style={{ background:"rgba(245,164,30,.07)", border:"1px solid rgba(245,164,30,.2)", borderRadius:12, padding:"10px 16px", marginBottom:"1rem", fontSize:".8rem", color:"rgba(245,210,130,.75)" }}>
              <strong style={{ color:"#f5a41e" }}>{details.emoji} {selectedCrop}</strong> — {details.note}
            </div>
          )}

          <div className="price-hero">
            <div>
              <div style={{ fontSize:".7rem", color:"rgba(200,230,180,.4)", marginBottom:4 }}>CURRENT MARKET PRICE</div>
              <div className="price-big" style={{ color: isSpice ? "#f5a41e" : "#f5c842" }}>
                ₹{currentPrice.toLocaleString()}
              </div>
              <div className="price-unit">{details.unit || "₹/quintal"} · March 2026</div>
            </div>
            <div style={{ marginLeft:"auto", textAlign:"right" }}>
              <span className={`badge ${parseFloat(priceChange) >= 0 ? "badge-green" : "badge-red"}`}>
                {parseFloat(priceChange) >= 0 ? "▲" : "▼"} {Math.abs(priceChange)}% MoM
              </span>
              <div style={{ fontSize:".72rem", color:"rgba(200,230,180,.35)", marginTop:6 }}>vs ₹{prevPrice.toLocaleString()} last month</div>
            </div>
            <div style={{ marginLeft:"1.5rem", padding:".85rem", background: isSpice ? "rgba(245,164,30,.08)" : "rgba(123,193,66,.08)", borderRadius:10, border:`1px solid ${isSpice ? "rgba(245,164,30,.2)" : "rgba(123,193,66,.15)"}` }}>
              <div style={{ fontSize:".68rem", color:"rgba(200,230,180,.4)", marginBottom:3 }}>4-MONTH FORECAST</div>
              <div style={{ fontFamily:"Playfair Display, serif", fontSize:"1.4rem", color: bullish ? accentColor : "#e74c3c" }}>
                ₹{futurePrice.toLocaleString()}
              </div>
              <div style={{ fontSize:".72rem", color: bullish ? accentColor : "#e74c3c" }}>
                {bullish ? "📈 Bullish" : "📉 Bearish"} outlook
              </div>
            </div>
          </div>

          <div className="card">
            <div className="card-title">{details.emoji} {selectedCrop} — Historical + AI Forecast ({details.unit})</div>
            <ResponsiveContainer width="100%" height={260}>
              <LineChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(123,193,66,0.08)" />
                <XAxis dataKey="month" tick={{ fill:"rgba(200,230,180,0.5)", fontSize:11 }} axisLine={false} tickLine={false} />
                <YAxis domain={["auto","auto"]} tick={{ fill:"rgba(200,230,180,0.5)", fontSize:11 }} axisLine={false} tickLine={false} tickFormatter={v => v >= 1000 ? `${(v/1000).toFixed(0)}k` : v} />
                <Tooltip contentStyle={{ background:"rgba(10,26,12,0.95)", border:"1px solid rgba(123,193,66,0.3)", borderRadius:8, color:"#e8f0e8" }} formatter={v => v ? [`₹${Number(v).toLocaleString()}`, ""] : [null, ""]} />
                <Legend wrapperStyle={{ color:"rgba(200,230,180,0.6)", fontSize:"0.8rem" }} />
                <Line type="monotone" dataKey="historical" name="Historical"   stroke={accentColor} strokeWidth={2.5} dot={{ r:4, fill:accentColor }} connectNulls />
                <Line type="monotone" dataKey="forecast"   name="AI Forecast" stroke={foreColor}   strokeWidth={2.5} strokeDasharray="6 3" dot={{ r:4, fill:foreColor }} connectNulls />
              </LineChart>
            </ResponsiveContainer>
          </div>

          <div className="two-col">
            <div className="card">
              <div className="card-title">📋 Crop Profile</div>
              {[
                ["Crop",         (details.emoji || "") + " " + selectedCrop],
                ["Category",     isSpice ? "🌶 Premium Spice" : "🌾 Staple Crop"],
                ["Best Season",  details.season || "—"],
                ["Water Need",   details.water  || "—"],
                ["Profit Level", details.profit || "—"],
                ["Duration",     details.duration || "—"],
                ...(isSpice ? [["Ideal Soil", details.soil || "—"], ["Best Region", details.region || "—"]] : []),
              ].map(([k, v]) => (
                <div key={k} style={{ display:"flex", justifyContent:"space-between", fontSize:".85rem", borderBottom:"1px solid rgba(123,193,66,.07)", paddingBottom:8, marginBottom:8 }}>
                  <span style={{ color:"rgba(200,230,180,.45)" }}>{k}</span>
                  <span style={{ color: isSpice ? "#f5d090" : "#c8e6c9", fontWeight:500, textAlign:"right", maxWidth:"55%" }}>{v}</span>
                </div>
              ))}
            </div>
            <div className="card">
              <div className="card-title">💡 Market Signals</div>
              {(isSpice ? [
                { s:"Export Demand", d:"Strong international demand from EU, Middle East, US.", good:true  },
                { s:"GI Tag",        d:"Authentic Indian spices command 20–40% price premium.", good:true  },
                { s:"Spices Board",  d:"Register with Spices Board India for export subsidies.", good:true  },
                { s:"Value Add",     d:"Processed & graded spice fetch 2–3× raw farm-gate price.", good:true },
              ] : [
                { s:"Demand",  d:"Domestic demand remains strong, exports up 8% YoY.",        good:true  },
                { s:"Supply",  d:"Adequate supply levels expected in near term.",               good:true  },
                { s:"Weather", d:"Favourable La Niña effect. Monsoon prediction: normal.",      good:true  },
                { s:"MSP",     d:"Government MSP provides price floor. Market currently above MSP.", good:true },
              ]).map((m, i) => (
                <div className={`alert ${m.good ? "good" : "warn"}`} key={i} style={{ marginBottom:8 }}>
                  <span>{m.good ? "✅" : "⚠️"}</span>
                  <span><strong>{m.s}:</strong> {m.d}</span>
                </div>
              ))}
            </div>
          </div>
        </>
      )}
    </div>
  );
}
