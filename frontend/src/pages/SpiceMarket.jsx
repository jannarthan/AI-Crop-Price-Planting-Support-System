// pages/SpiceMarket.jsx – Dedicated Spice Intelligence Page
import { useEffect, useRef } from "react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";
import { CROP_DETAILS, SPICE_CROPS } from "../constants";

const SPICE_STATS = [
  { label:"Black Pepper", value:"₹720/kg",    change:"+8.2%",  up:true,  icon:"🌶" },
  { label:"Cardamom",     value:"₹1,240/kg",  change:"+5.4%",  up:true,  icon:"💚" },
  { label:"Saffron",      value:"₹3,200/g",   change:"+12.3%", up:true,  icon:"🔴" },
  { label:"Cloves",       value:"₹1,050/kg",  change:"+3.0%",  up:true,  icon:"🟤" },
];

const GLOBAL_DATA = [
  { name:"Pepper",   india:720,  global:600  },
  { name:"Cardamom", india:1240, global:1000 },
  { name:"Cloves",   india:1050, global:900  },
  { name:"Cinnamon", india:450,  global:380  },
  { name:"Ginger",   india:55,   global:40   },
  { name:"Turmeric", india:185,  global:120  },
];

export default function SpiceMarket() {
  return (
    <div className="page-fade">
      <h1 className="section-title">🌶 Spice Market Intelligence</h1>
      <p className="section-sub">India is the world's largest spice producer — ₹35,000+ crore annual export market. Track all 10 premium spice crops.</p>

      <div className="stats-grid">
        {SPICE_STATS.map((s, i) => (
          <div className="stat-card" key={i} style={{ borderColor:"rgba(245,164,30,.2)" }}>
            <div className="stat-icon">{s.icon}</div>
            <div className="stat-label">{s.label}</div>
            <div className="stat-value" style={{ fontSize: s.value.length > 8 ? "1.2rem" : "1.6rem", color:"#f5d090" }}>{s.value}</div>
            <div className={`stat-change ${s.up ? "up" : "down"}`}>{s.up ? "▲" : "▼"} {s.change} MoM</div>
          </div>
        ))}
      </div>

      {/* Spice growing guide */}
      <div className="card">
        <div className="card-title">🌿 Premium Spice Crops — Complete Growing Guide</div>
        <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(280px,1fr))", gap:".85rem" }}>
          {SPICE_CROPS.map(name => {
            const d = CROP_DETAILS[name];
            if (!d) return null;
            return (
              <div key={name} style={{ background:"rgba(245,164,30,.05)", border:"1px solid rgba(245,164,30,.18)", borderRadius:12, padding:"1rem" }}>
                <div style={{ fontSize:"1.5rem", marginBottom:5 }}>{d.emoji}</div>
                <div style={{ fontFamily:"Playfair Display,serif", fontSize:".95rem", color:"#f5d090", marginBottom:2 }}>{name}</div>
                <div style={{ fontSize:".7rem", color:"rgba(245,200,120,.45)", marginBottom:8 }}>{d.region}</div>
                <div style={{ fontSize:".73rem", color:"rgba(200,200,180,.65)", lineHeight:1.8 }}>
                  🌱 Soil: {d.soil}<br />
                  💧 Water: {d.water}<br />
                  ⏱ {d.duration}<br />
                  💰 Profit: <strong style={{ color:"#f5a41e" }}>{d.profit}</strong><br />
                  📦 Unit: {d.unit}
                </div>
                <div style={{ fontSize:".7rem", color:"rgba(245,200,120,.55)", marginTop:8, fontStyle:"italic", borderTop:"1px solid rgba(245,164,30,.15)", paddingTop:6 }}>
                  {d.note}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Global comparison chart */}
      <div className="card">
        <div className="card-title">📊 India Market Price vs Global Average (₹/kg)</div>
        <ResponsiveContainer width="100%" height={240}>
          <BarChart data={GLOBAL_DATA}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(123,193,66,0.08)" />
            <XAxis dataKey="name" tick={{ fill:"rgba(200,230,180,0.5)", fontSize:11 }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fill:"rgba(200,230,180,0.5)", fontSize:11 }} axisLine={false} tickLine={false} />
            <Tooltip contentStyle={{ background:"rgba(10,26,12,0.95)", border:"1px solid rgba(123,193,66,0.3)", borderRadius:8, color:"#e8f0e8" }} formatter={v => [`₹${v}`, ""]} />
            <Legend wrapperStyle={{ color:"rgba(200,230,180,0.6)", fontSize:"0.8rem" }} />
            <Bar dataKey="india"  name="India Market"  fill="#f5a41e" radius={[4,4,0,0]} />
            <Bar dataKey="global" name="Global Avg"    fill="rgba(123,193,66,.5)" radius={[4,4,0,0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div className="two-col">
        <div className="card">
          <div className="card-title">📋 Export Advisory</div>
          <div className="alert good" style={{ marginBottom:8 }}>✅ <span><strong>Spices Board India</strong> — Register for export license & get subsidies up to 25%.</span></div>
          <div className="alert good" style={{ marginBottom:8 }}>✅ <span><strong>GI Tags</strong> — Malabar Pepper, Alleppey Cardamom, Kashmir Saffron command 20–40% premium.</span></div>
          <div className="alert info" style={{ marginBottom:8 }}>💡 <span><strong>e-NAM Platform</strong> — List spices on National Agricultural Market for pan-India buyers.</span></div>
          <div className="alert info" style={{ marginBottom:8 }}>💡 <span><strong>Organic Certification</strong> — Organic spices fetch 2× price in EU/US markets.</span></div>
        </div>
        <div className="card">
          <div className="card-title">🏆 Most Profitable Spices Ranked</div>
          {[
            { rank:1, name:"Saffron",      profit:"₹2.5–4.5 lakh/kg", badge:"Exceptional" },
            { rank:2, name:"Vanilla",      profit:"₹40,000–70,000/kg", badge:"Exceptional" },
            { rank:3, name:"Cardamom",     profit:"₹800–1,500/kg",    badge:"Very High"   },
            { rank:4, name:"Black Pepper", profit:"₹600–900/kg",       badge:"Very High"   },
            { rank:5, name:"Cloves",       profit:"₹900–1,200/kg",    badge:"Very High"   },
            { rank:6, name:"Star Anise",   profit:"₹800–1,200/kg",    badge:"High"        },
          ].map(r => (
            <div key={r.rank} style={{ display:"flex", alignItems:"center", gap:12, borderBottom:"1px solid rgba(123,193,66,.07)", paddingBottom:8, marginBottom:8, fontSize:".83rem" }}>
              <div style={{ width:24, height:24, borderRadius:"50%", background:"rgba(245,164,30,.15)", border:"1px solid rgba(245,164,30,.3)", display:"flex", alignItems:"center", justifyContent:"center", fontSize:".7rem", color:"#f5a41e", fontWeight:600, flexShrink:0 }}>{r.rank}</div>
              <div style={{ flex:1 }}>
                <div style={{ color:"#f5d090", fontWeight:500 }}>{CROP_DETAILS[r.name]?.emoji} {r.name}</div>
                <div style={{ fontSize:".72rem", color:"rgba(200,230,180,.45)" }}>{r.profit}</div>
              </div>
              <span className="badge bgo">{r.badge}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
