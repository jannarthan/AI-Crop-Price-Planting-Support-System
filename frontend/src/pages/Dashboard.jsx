// pages/Dashboard.jsx – with Premium Spice Crops
import { AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";

const ALERTS = [
  { type:"warn", icon:"⚠️", title:"Black Pepper",     body:"Export demand surging from EU. Best time to sell stock." },
  { type:"good", icon:"✅", title:"Cardamom",         body:"Kerala harvest expected below avg — prices will rise. Hold if possible." },
  { type:"info", icon:"💡", title:"Turmeric",         body:"Maharashtra surplus dragging prices. Andhra farmers should wait 3 weeks." },
  { type:"warn", icon:"⚠️", title:"Saffron",          body:"Kashmir crop quality concerns — premium grade fetches ₹4.5L/kg on export." },
  { type:"good", icon:"✅", title:"Good Rabi Season", body:"Wheat & Mustard MSP increased by 7% this year." },
];

const WHEAT_HIST = [
  { m:"Oct",p:2100 },{ m:"Nov",p:2180 },{ m:"Dec",p:2250 },
  { m:"Jan",p:2300 },{ m:"Feb",p:2280 },{ m:"Mar",p:2350 },
];

const BAR_DATA = [
  { name:"Wheat",   price:2350,  msp:2275  },
  { name:"Mustard", price:5820,  msp:5650  },
  { name:"Pepper",  price:72000, msp:0     },
  { name:"Cardamom",price:124000,msp:0     },
  { name:"Saffron", price:320000,msp:0     },
  { name:"Vanilla", price:540000,msp:0     },
];

const STATS = [
  { label:"Black Pepper",  value:"₹720/kg",      change:"+8.2%",  up:true,  icon:"🌶" },
  { label:"Cardamom",      value:"₹1,240/kg",    change:"+5.4%",  up:true,  icon:"💚" },
  { label:"Saffron",       value:"₹3,200/g",     change:"+12.3%", up:true,  icon:"🔴" },
  { label:"Vanilla",       value:"₹54,000/kg",   change:"+3.8%",  up:true,  icon:"🤍" },
  { label:"Wheat",         value:"₹2,350/qtl",   change:"+4.6%",  up:true,  icon:"🌾" },
  { label:"Onion",         value:"₹2,200/qtl",   change:"-12%",   up:false, icon:"🧅" },
];

export default function Dashboard() {
  return (
    <div className="page-fade">
      <h1 className="section-title">Farm Dashboard</h1>
      <p className="section-sub">Real-time market overview — March 2026 · Staples + Premium Spice Crops</p>

      {/* Spice banner */}
      <div style={{ background:"linear-gradient(135deg,rgba(192,104,10,.12),rgba(245,164,30,.06))", border:"1px solid rgba(245,164,30,.25)", borderRadius:14, padding:"1rem 1.25rem", marginBottom:"1.25rem", display:"flex", alignItems:"center", gap:14 }}>
        <span style={{ fontSize:"1.8rem" }}>🌶</span>
        <div style={{ fontSize:".82rem", color:"rgba(245,220,160,.8)", lineHeight:1.7 }}>
          <strong style={{ color:"#f5a41e" }}>Premium Spice Crops Now Tracked!</strong> — Black Pepper · Cardamom · Turmeric · Saffron · Cloves · Vanilla · Cinnamon · Ginger · Fenugreek · Star Anise
        </div>
      </div>

      {/* Stats grid */}
      <div className="stats-grid">
        {STATS.map((s, i) => (
          <div className="stat-card" key={i}>
            <div className="stat-icon">{s.icon}</div>
            <div className="stat-label">{s.label}</div>
            <div className="stat-value" style={{ fontSize: s.value.length > 9 ? "1.2rem" : "1.6rem" }}>{s.value}</div>
            <div className={`stat-change ${s.up ? "up" : "down"}`}>{s.up ? "▲" : "▼"} {s.change} MoM</div>
          </div>
        ))}
      </div>

      <div className="two-col">
        <div className="card">
          <div className="card-title">📢 Market Alerts</div>
          {ALERTS.map((a, i) => (
            <div className={`alert ${a.type}`} key={i}>
              <span>{a.icon}</span>
              <span><strong>{a.title}</strong> — {a.body}</span>
            </div>
          ))}
        </div>
        <div className="card">
          <div className="card-title">🌾 Wheat Price Trend (₹/quintal)</div>
          <ResponsiveContainer width="100%" height={180}>
            <AreaChart data={WHEAT_HIST}>
              <defs>
                <linearGradient id="wg" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%"  stopColor="#7bc142" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#7bc142" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(123,193,66,0.1)" />
              <XAxis dataKey="m" tick={{ fill:"rgba(200,230,180,0.5)", fontSize:11 }} axisLine={false} tickLine={false} />
              <YAxis domain={["auto","auto"]} tick={{ fill:"rgba(200,230,180,0.5)", fontSize:11 }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={{ background:"rgba(10,26,12,0.95)", border:"1px solid rgba(123,193,66,0.3)", borderRadius:8, color:"#e8f0e8" }} />
              <Area type="monotone" dataKey="p" stroke="#7bc142" strokeWidth={2} fill="url(#wg)" dot={false} />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="card">
        <div className="card-title">📊 Crop Value Comparison — Staples vs Spices (₹/quintal equiv)</div>
        <ResponsiveContainer width="100%" height={210}>
          <BarChart data={BAR_DATA}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(123,193,66,0.08)" />
            <XAxis dataKey="name" tick={{ fill:"rgba(200,230,180,0.5)", fontSize:11 }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fill:"rgba(200,230,180,0.5)", fontSize:11 }} axisLine={false} tickLine={false} tickFormatter={v => v >= 1000 ? `${(v/1000).toFixed(0)}k` : v} />
            <Tooltip contentStyle={{ background:"rgba(10,26,12,0.95)", border:"1px solid rgba(123,193,66,0.3)", borderRadius:8, color:"#e8f0e8" }} formatter={v => [`₹${v.toLocaleString()}`, ""]} />
            <Legend wrapperStyle={{ color:"rgba(200,230,180,0.6)", fontSize:"0.8rem" }} />
            <Bar dataKey="price" name="Market Price" fill="#f5a41e" radius={[4,4,0,0]} />
            <Bar dataKey="msp"   name="MSP"          fill="rgba(123,193,66,0.5)" radius={[4,4,0,0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
