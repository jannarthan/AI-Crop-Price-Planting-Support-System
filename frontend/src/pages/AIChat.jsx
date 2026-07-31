// pages/AIChat.jsx
import { useState, useRef, useEffect } from "react";
import { sendChatMessage } from "../api";
import { QUICK_PROMPTS } from "../constants";

const INITIAL = [{
  role: "ai",
  text: "🌱 Namaste! I'm your AI Agriculture Advisor. Ask me anything — crop recommendations, market prices, pest control, fertilizer schedules, or farming best practices. How can I help you today?",
}];

export default function AIChat() {
  const [messages, setMessages] = useState(INITIAL);
  const [input,    setInput]    = useState("");
  const [loading,  setLoading]  = useState(false);
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior:"smooth" });
  }, [messages]);

  async function send(text) {
    const msg = text || input.trim();
    if (!msg || loading) return;
    setInput("");
    const next = [...messages, { role:"user", text:msg }];
    setMessages(next);
    setLoading(true);
    try {
      const reply = await sendChatMessage(next);
      setMessages(prev => [...prev, { role:"ai", text:reply }]);
    } catch {
      setMessages(prev => [...prev, { role:"ai", text:"⚠️ Connection error. Please make sure the backend server is running and try again." }]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="page-fade">
      <h1 className="section-title">🤖 AI Agriculture Assistant</h1>
      <p className="section-sub">Ask anything about crops, prices, soil, pests, fertilizers, weather, or government schemes.</p>

      <div className="chat-container">
        <div className="chat-header">
          <div className="chat-dot" />
          AgriBot — Powered by Claude AI · Always online
        </div>

        <div className="chat-messages">
          {messages.map((m, i) => (
            <div className={`msg ${m.role}`} key={i}>
              <div className={`msg-avatar ${m.role === "ai" ? "ai" : "usr"}`}>
                {m.role === "ai" ? "🌿" : "👨‍🌾"}
              </div>
              <div className="msg-bubble" style={{ whiteSpace:"pre-wrap" }}>{m.text}</div>
            </div>
          ))}
          {loading && (
            <div className="msg ai">
              <div className="msg-avatar ai">🌿</div>
              <div className="msg-bubble" style={{ display:"flex", alignItems:"center", gap:8 }}>
                <span className="spinner" /> Thinking…
              </div>
            </div>
          )}
          <div ref={bottomRef} />
        </div>

        <div className="quick-prompts">
          {QUICK_PROMPTS.map((p, i) => (
            <button key={i} className="quick-prompt-btn" onClick={() => send(p)}>{p}</button>
          ))}
        </div>

        <div className="chat-input-area">
          <textarea
            className="chat-input"
            rows={1}
            placeholder="Ask about crops, prices, soil, pests, fertilizers…"
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={e => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); send(); } }}
          />
          <button className="btn-primary" onClick={() => send()} disabled={loading || !input.trim()}>
            {loading ? <span className="spinner" /> : "Send 🚀"}
          </button>
        </div>
      </div>
    </div>
  );
}
