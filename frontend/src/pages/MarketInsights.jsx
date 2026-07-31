// pages/MarketInsights.jsx – Staples + Spice Crops
import { useState, useEffect } from "react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";
import { fetchMarketData } from "../api";
import { MARKET_ROWS } from "../constants";

const BAR_DATA = [
  { name:"Wheat",   market:2380,  msp:2275  },
  { name:"Mustard", market:5820,  msp:5650  },
  { name:"Pepper",  market:72000, msp:0     },
  { name:"Cardamom",market:124000,msp:0     },
  { name:"Cloves",  market:105000,msp:0     },
  { name:"Cinnamon",market:45000, msp:0     },
];

export default function MarketInsights() {
  const [rows, setRows] = useState(MARKET_ROWS);

  useEffect(() => {
    fetchMarketData()
      .then(d => setRows(d.rows))
      .catch(() => {});
  }, []);

  return (
    <div className="page-fade">
      <h1 className="section-title">📈 Market Insights</h1>
      <p className="section-sub">Mandi prices for staple & spice crops across major Indian markets — March 2026.</p>

      <div className="card">
        <div className="card-title">🏪 Mandi Price Report — Staples + Spices (₹)</div>
        <div style={{ overflowX:"auto" }}>
          <table className="market-table">
            <thead>
              <tr>
                <th>Crop</th><th>Region</th><th>Unit</th><th>MSP / Floor</th>
                <th>Market Price</th><th>MoM Change</th><th>Status</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r, i) => {
                const isSpice = !r.msp;
                return (
                  <tr key={i}>
                    <td style={{ fontWeight:600, color: isSpice ? "#f5d090" : "#c8e6c9" }}>{r.crop}</td>
                    <td>{r.region}</td>
                    <td style={{ color:"rgba(200,230,180,.4)", fontSize:".75rem" }}>{r.unit}</td>
                    <td style={{ color:"rgba(200,230,180,.45)" }}>{r.msp ? `₹${r.msp.toLocaleString()}` : "—"}</td>
                    <td style={{ fontWeight:600, color: isSpice ? "#f5d090" : "inherit" }}>
                      ₹{r.market.toLocaleString()}
                    </td>
                    <td>
                      <span className={`badge ${r.mood === "up" ? "badge-green" : "badge-red"}`}>
                        {r.mood === "up" ? "▲" : "▼"} {r.trend}
                      </span>
                    </td>
                    <td>
                      <span className={`badge ${r.mood === "up" ? (isSpice ? "bgo" : "badge-green") : "badge-gold"}`}>
                        {r.mood === "up" ? (isSpice ? "Bullish 🌶" : (r.msp && r.market > r.msp ? "Above MSP" : "Rising")) : "Caution"}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      <div className="card">
        <div className="card-title">📊 Market Price Comparison — Staples vs Spices (₹/quintal equiv)</div>
        <ResponsiveContainer width="100%" height={240}>
          <BarChart data={BAR_DATA} layout="vertical">
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(123,193,66,0.1)" horizontal={false} />
            <XAxis type="number" tick={{ fill:"rgba(200,230,180,0.5)", fontSize:11 }} axisLine={false} tickLine={false} tickFormatter={v => v >= 1000 ? `${(v/1000).toFixed(0)}k` : v} />
            <YAxis dataKey="name" type="category" tick={{ fill:"rgba(200,230,180,0.7)", fontSize:12 }} axisLine={false} tickLine={false} width={65} />
            <Tooltip contentStyle={{ background:"rgba(10,26,12,0.95)", border:"1px solid rgba(123,193,66,0.3)", borderRadius:8, color:"#e8f0e8" }} formatter={v => [`₹${v.toLocaleString()}`, ""]} />
            <Legend wrapperStyle={{ color:"rgba(200,230,180,0.6)", fontSize:"0.8rem" }} />
            <Bar dataKey="market" name="Market Price" fill="#f5a41e" radius={[0,4,4,0]} />
            <Bar dataKey="msp"    name="MSP"          fill="rgba(123,193,66,.45)" radius={[0,4,4,0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div className="card">
        <div className="card-title">💡 Market Advisory</div>
        <div className="two-col">
          <div>
            <div className="alert good" style={{ marginBottom:10 }}>✅ <span><strong>Black Pepper & Cardamom</strong> — Export demand strong. Prime selling window open.</span></div>
            <div className="alert good" style={{ marginBottom:10 }}>✅ <span><strong>Saffron</strong> — Premium grade at record ₹3,200/g. Export to EU directly via Spices Board.</span></div>
            <div className="alert warn" style={{ marginBottom:10 }}>⚠️ <span><strong>Turmeric</strong> — Maharashtra surplus. Hold 2–3 weeks for better prices.</span></div>
            <div className="alert warn" style={{ marginBottom:10 }}>⚠️ <span><strong>Ginger</strong> — Falling prices. Consider dry ginger processing for better returns.</span></div>
          </div>
          <div>
            <div className="alert good" style={{ marginBottom:10 }}>✅ <span><strong>Wheat & Mustard</strong> — Market above MSP. Good time to sell staples.</span></div>
            <div className="alert info" style={{ marginBottom:10 }}>💡 <span><strong>Spices Board India</strong> — Register at spicesboard.gov.in for export certification & subsidies.</span></div>
            <div className="alert info" style={{ marginBottom:10 }}>💡 <span><strong>GI Tag Premium</strong> — Malabar Pepper & Alleppey Cardamom command 25–40% above generic.</span></div>
            <div className="alert warn" style={{ marginBottom:10 }}>⚠️ <span><strong>Soybean</strong> — Below MSP. Approach NAFED for MSP procurement support.</span></div>
          </div>
        </div>
      </div>
    </div>
  );
}
