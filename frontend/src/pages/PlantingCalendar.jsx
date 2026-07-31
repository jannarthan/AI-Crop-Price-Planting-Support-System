// pages/PlantingCalendar.jsx – with Spice Crops
import { CALENDAR_DATA } from "../constants";

export default function PlantingCalendar() {
  return (
    <div className="page-fade">
      <h1 className="section-title">📅 Crop Planting Calendar</h1>
      <p className="section-sub">Month-wise planting, growing & harvest — staple crops + spice crops included.</p>

      <div className="calendar-grid">
        {CALENDAR_DATA.map(({ month, crops }) => (
          <div className="cal-month" key={month}>
            <div className="cal-month-name">{month}</div>
            <div className="cal-crops">
              {crops.map(c => (
                <div className="cal-crop" key={c.name}>
                  <div className="cal-dot" style={{ background: c.color }} />
                  {c.name}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div style={{ height:"1px", background:"rgba(123,193,66,0.1)", margin:"1.5rem 0" }} />

      <div className="two-col">
        <div className="card">
          <div className="card-title">🌦 Kharif Season (Jun – Nov)</div>
          <div style={{ fontSize:".85rem", color:"rgba(200,230,180,.7)", lineHeight:2 }}>
            <strong style={{ color:"#7bc142" }}>Sow:</strong> June – July<br />
            <strong style={{ color:"#7bc142" }}>Staple Crops:</strong> Rice, Maize, Soybean, Cotton, Sugarcane<br />
            <strong style={{ color:"#f5a41e" }}>Spice Crops:</strong> Black Pepper, Cardamom, Turmeric, Ginger, Cloves, Vanilla<br />
            <strong style={{ color:"#7bc142" }}>Harvest:</strong> September – November
          </div>
        </div>
        <div className="card">
          <div className="card-title">❄️ Rabi Season (Nov – Apr)</div>
          <div style={{ fontSize:".85rem", color:"rgba(200,230,180,.7)", lineHeight:2 }}>
            <strong style={{ color:"#f5c842" }}>Sow:</strong> October – December<br />
            <strong style={{ color:"#f5c842" }}>Staple Crops:</strong> Wheat, Mustard, Potato, Onion, Chickpea<br />
            <strong style={{ color:"#f5a41e" }}>Spice Crops:</strong> Saffron (Oct only, J&K), Fenugreek, Cinnamon (prune)<br />
            <strong style={{ color:"#f5c842" }}>Harvest:</strong> March – April
          </div>
        </div>
      </div>

      <div className="card">
        <div className="card-title">🌶 Spice Crop Quick Planting Reference</div>
        <div style={{ overflowX:"auto" }}>
          <table style={{ width:"100%", borderCollapse:"collapse" }}>
            <thead>
              <tr>
                {["Spice","Best Month to Sow","Harvest Month","Region","Duration"].map(h => (
                  <th key={h} style={{ padding:"8px 12px", textAlign:"left", fontSize:".7rem", color:"rgba(245,164,30,.5)", textTransform:"uppercase", letterSpacing:".07em", borderBottom:"1px solid rgba(245,164,30,.15)" }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {[
                ["🌶 Black Pepper", "May–Jun",  "Sep–Oct",  "Kerala, Karnataka",    "Perennial"],
                ["💚 Cardamom",    "May–Jun",  "Aug–Sep",  "Kerala, Karnataka",    "3 yr to harvest"],
                ["🟡 Turmeric",    "Apr–May",  "Nov–Jan",  "Andhra, Tamil Nadu",   "8–9 months"],
                ["🔴 Saffron",     "Sep–Oct",  "Oct–Nov",  "J&K Pampore only",     "4 months"],
                ["🟤 Cloves",      "May–Jul",  "Dec–Jan",  "Kerala",               "Perennial"],
                ["🤍 Vanilla",     "May–Jun",  "Sep–Nov",  "Kerala, Karnataka",    "3 yr to harvest"],
                ["🟫 Cinnamon",    "Year-round","Year-round","Kerala, Tamil Nadu",  "Perennial"],
                ["🫚 Ginger",      "Apr–May",  "Dec–Jan",  "Kerala, Karnataka",    "8–9 months"],
                ["🌿 Fenugreek",   "Oct–Nov",  "Jan–Feb",  "Rajasthan, Gujarat",   "4–5 months"],
                ["⭐ Star Anise",  "Feb–Mar",  "Oct–Nov",  "Arunachal, Manipur",   "Perennial"],
              ].map(([spice, sow, harvest, region, dur], i) => (
                <tr key={i}>
                  <td style={{ padding:"10px 12px", fontSize:".83rem", color:"#f5d090", borderBottom:"1px solid rgba(255,255,255,.03)", fontWeight:500 }}>{spice}</td>
                  <td style={{ padding:"10px 12px", fontSize:".83rem", color:"rgba(200,230,180,.75)", borderBottom:"1px solid rgba(255,255,255,.03)" }}>{sow}</td>
                  <td style={{ padding:"10px 12px", fontSize:".83rem", color:"rgba(200,230,180,.75)", borderBottom:"1px solid rgba(255,255,255,.03)" }}>{harvest}</td>
                  <td style={{ padding:"10px 12px", fontSize:".83rem", color:"rgba(200,230,180,.6)",  borderBottom:"1px solid rgba(255,255,255,.03)" }}>{region}</td>
                  <td style={{ padding:"10px 12px", fontSize:".83rem", color:"#f5a41e",              borderBottom:"1px solid rgba(255,255,255,.03)" }}>{dur}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
