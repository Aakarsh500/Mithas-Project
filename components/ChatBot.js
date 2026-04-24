"use client";

import { useState, useEffect, useRef } from "react";
import { Icon } from "./Icons";
import { useAuth } from "./AuthProvider";

const REPLIES = [
  [["hi", "hello", "hey"], "Hi {name}! 😊 I'm ScholBot. Ask me anything about scholarships!"],
  [["scholarship", "scheme"], "Browse scholarships in the 'Scholarships' tab. Complete your profile to see match scores!"],
  [["apply", "how to apply"], "Click 'Details' on any scholarship card, then hit 'Apply Now' — it links to the official portal."],
  [["eligib", "eligible"], "Eligibility depends on category, income, CGPA, state and course. Check your profile for accurate matching."],
  [["income"], "Most scholarships have an income ceiling. Lower income = more options. Check the card for the limit."],
  [["cgpa", "marks", "grade", "percentage"], "Many scholarships need ≥6.0 CGPA. Higher scores unlock more opportunities!"],
  [["deadline", "date", "last date"], "Every card shows a deadline. Sort by 'Earliest Deadline' to see what's closing soon."],
  [["recommend", "best", "suggest"], "Go to Profile → Picks tab. We rank scholarships by your win probability!"],
  [["document", "docs", "paper"], "Each scholarship card shows the required documents. Click 'Details' to see the full checklist."],
  [["profile"], "Complete your profile (category, state, income, CGPA) to get personalized match scores."],
  [["save", "bookmark"], "Click the ★ star on any card to save it. View all saved scholarships from your profile."],
  [["roadmap", "checklist"], "Go to Profile → Roadmap tab. It shows all documents you need across your saved scholarships."],
  [["sc", "st", "obc", "minority"], "Filter by category in the sidebar to see scholarships targeting your community."],
  [["state", "delhi", "maharashtra", "karnataka", "up", "tamil"], "Use the state filter to see region-specific scholarships alongside national ones."],
  [["thank", "thanks"], "You're welcome! Good luck with your applications! 🎓"],
];

function getReply(msg, name) {
  const m = msg.toLowerCase().trim();
  for (const [keys, reply] of REPLIES) {
    if (keys.some((k) => m.includes(k))) return reply.replace("{name}", name);
  }
  return `I'm not sure about that, ${name}. Try asking about scholarships, eligibility, deadlines, or documents!`;
}

export default function ChatBot() {
  const { user } = useAuth();
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([
    { role: "bot", text: "Hi! I'm ScholBot 🎓 Ask me about scholarships, eligibility, deadlines, documents, or how to apply!" },
  ]);
  const [input, setInput] = useState("");
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const send = () => {
    const txt = input.trim();
    if (!txt) return;
    const name = user?.name?.split(" ")[0] || "there";
    const reply = getReply(txt, name);
    setMessages((prev) => [...prev, { role: "user", text: txt }, { role: "bot", text: reply }]);
    setInput("");
  };

  return (
    <div className="chat-panel">
      {open && (
        <div className="chat-window">
          <div className="chat-header">
            <div className="chat-header-left">
              <div style={{ width: 32, height: 32, background: "rgba(255,255,255,0.2)", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <Icon.bot />
              </div>
              <div>
                <div className="chat-title">ScholBot</div>
                <div className="chat-subtitle">Scholarship Assistant</div>
              </div>
            </div>
            <button className="chat-close" onClick={() => setOpen(false)}><Icon.close /></button>
          </div>
          <div className="chat-messages">
            {messages.map((m, i) => (
              <div key={i} className={`chat-msg ${m.role === "user" ? "user" : "bot"}`}>{m.text}</div>
            ))}
            <div ref={bottomRef} />
          </div>
          <div className="chat-input-row">
            <input
              className="chat-input"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && send()}
              placeholder="Ask about scholarships…"
            />
            <button className="chat-send" onClick={send}><Icon.send /></button>
          </div>
        </div>
      )}
      <button className="chat-toggle" onClick={() => setOpen((o) => !o)}>
        {open ? <Icon.close /> : <Icon.bot />}
      </button>
    </div>
  );
}
