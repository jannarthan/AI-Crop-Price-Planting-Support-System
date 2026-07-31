// App.jsx – Root component with Spice Market tab added
import { useState } from "react";
import Dashboard        from "./pages/Dashboard";
import CropAdvisor      from "./pages/CropAdvisor";
import PriceForecast    from "./pages/PriceForecast";
import AIChat           from "./pages/AIChat";
import PlantingCalendar from "./pages/PlantingCalendar";
import MarketInsights   from "./pages/MarketInsights";
import SpiceMarket      from "./pages/SpiceMarket";
import "./App.css";

const TABS = [
  { id:"dashboard", label:"Dashboard",        icon:"📊" },
  { id:"advisor",   label:"Crop Advisor",      icon:"🌱" },
  { id:"prices",    label:"Price Forecast",    icon:"💰" },
  { id:"spices",    label:"Spice Market",      icon:"🌶", accent:true },
  { id:"chat",      label:"AI Assistant",      icon:"🤖" },
  { id:"calendar",  label:"Planting Calendar", icon:"📅" },
  { id:"market",    label:"Market Insights",   icon:"📈" },
];

export default function App() {
  const [tab, setTab] = useState("dashboard");

  return (
    <div className="agri-app">
      {/* Header */}
      <header className="header">
        <div className="logo">
          <div className="logo-icon">🌾</div>
          <div>
            <div className="logo-text">AgriMind AI</div>
            <div className="logo-sub">Smart Agriculture Decision System</div>
          </div>
        </div>
        <div className="header-right">
          <div className="weather-pill">☀️ 28°C · Tamil Nadu</div>
          <div className="weather-pill spice-pill">🌶 Spice Season Active</div>
        </div>
      </header>

      {/* Nav */}
      <nav className="nav">
        {TABS.map(t => (
          <button
            key={t.id}
            className={`nav-btn ${tab === t.id ? "active" : ""} ${t.accent ? "spice-tab" : ""}`}
            onClick={() => setTab(t.id)}
          >{t.icon} {t.label}</button>
        ))}
      </nav>

      {/* Pages */}
      <main className="main">
        {tab === "dashboard" && <Dashboard />}
        {tab === "advisor"   && <CropAdvisor />}
        {tab === "prices"    && <PriceForecast />}
        {tab === "spices"    && <SpiceMarket />}
        {tab === "chat"      && <AIChat />}
        {tab === "calendar"  && <PlantingCalendar />}
        {tab === "market"    && <MarketInsights />}
      </main>
    </div>
  );
}
