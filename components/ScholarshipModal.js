"use client";

import { useState, useEffect } from "react";
import { Icon } from "./Icons";
import { winProbability } from "@/lib/matchScore";

// Persist checked docs to localStorage keyed by scholarship id
function loadCheckedDocs(id) {
  if (typeof window === "undefined") return {};
  try {
    const raw = localStorage.getItem(`scholspot_docs_${id}`);
    return raw ? JSON.parse(raw) : {};
  } catch { return {}; }
}
function saveCheckedDocs(id, docs) {
  if (typeof window === "undefined") return;
  try { localStorage.setItem(`scholspot_docs_${id}`, JSON.stringify(docs)); } catch {}
}

export default function ScholarshipModal({ scholarship, user, onSave, onClose }) {
  if (!scholarship) return null;

  const [checkedDocs, setCheckedDocs] = useState(() => loadCheckedDocs(scholarship.id));

  // Sync to localStorage on every change
  useEffect(() => {
    saveCheckedDocs(scholarship.id, checkedDocs);
  }, [checkedDocs, scholarship.id]);

  const saved = user?.saved?.includes(scholarship.id);
  const wp = user?.profile?.category
    ? winProbability(user.profile, scholarship)
    : null;

  const wpColorMap = { green: "var(--accent2)", yellow: "var(--warning)", red: "var(--danger)", gray: "var(--text3)" };

  const daysLeft = Math.ceil(
    (new Date(scholarship.deadline) - new Date()) / (1000 * 60 * 60 * 24)
  );

  const amountLabel = scholarship.amount >= 100000
    ? `₹${(scholarship.amount / 100000).toFixed(scholarship.amount % 100000 === 0 ? 0 : 1)} Lakh`
    : `₹${scholarship.amount.toLocaleString()}`;

  const toggleDoc = (idx) => {
    setCheckedDocs((prev) => ({ ...prev, [idx]: !prev[idx] }));
  };

  const docs = scholarship.documents || [];
  const checkedCount = Object.values(checkedDocs).filter(Boolean).length;

  // ── Win Probability Breakdown ───────────────────────
  const renderWpBreakdown = () => {
    if (!wp || !user?.profile) return null;
    const factors = [];
    if (scholarship.cgpa > 0 && user.profile.cgpa) {
      const excess = user.profile.cgpa - scholarship.cgpa;
      factors.push({
        label: "Academic Score",
        detail: `Your CGPA ${user.profile.cgpa} vs required ${scholarship.cgpa}`,
        level: excess >= 2 ? "strong" : excess >= 0.5 ? "good" : "ok",
      });
    }
    if (scholarship.income > 0 && user.profile.income) {
      const ratio = 1 - user.profile.income / scholarship.income;
      factors.push({
        label: "Income Eligibility",
        detail: `₹${Number(user.profile.income).toLocaleString()} vs max ₹${scholarship.income.toLocaleString()}`,
        level: ratio > 0.5 ? "strong" : ratio > 0.2 ? "good" : "ok",
      });
    }
    factors.push({
      label: "Category Match",
      detail:
        scholarship.category === user.profile.category
          ? `Exact match: ${user.profile.category}`
          : scholarship.category === "General"
          ? "Open to all categories"
          : `Requires ${scholarship.category}`,
      level:
        scholarship.category === user.profile.category ? "strong"
        : scholarship.category === "General" ? "good"
        : "weak",
    });
    const tags = scholarship.tags || [];
    factors.push({
      label: "Competition Level",
      detail: tags.includes("central")
        ? "Central government — high applicants"
        : tags.includes("private") ? "Private — moderate"
        : tags.includes("state") ? "State-level — lower"
        : "Standard",
      level: tags.includes("central") ? "weak" : "good",
    });
    const levelEmoji = { strong: "🟢", good: "🔵", ok: "🟡", weak: "🔴" };
    const levelColor = { strong: "var(--accent2)", good: "var(--accent)", ok: "var(--warning)", weak: "var(--danger)" };

    return (
      <div className="wp-breakdown">
        <div className="wp-breakdown-title"><Icon.target /> Win Probability Breakdown</div>
        {factors.map((f) => (
          <div key={f.label} className="wp-factor">
            <div className="wp-factor-header">
              <span>{levelEmoji[f.level]}</span>
              <span style={{ fontWeight: 600, fontSize: 13 }}>{f.label}</span>
            </div>
            <div className="wp-factor-detail" style={{ color: levelColor[f.level] }}>{f.detail}</div>
          </div>
        ))}
      </div>
    );
  };

  return (
    <div className="modal-overlay" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="modal fade-in" style={{ maxWidth: 640 }}>
        <button className="modal-close" onClick={onClose}><Icon.close /></button>

        {/* Header Badge */}
        <div style={{ marginBottom: 8 }}>
          {wp && wp.score >= 70 && (
            <span className="badge badge-teal" style={{ marginBottom: 8, display: "inline-block" }}>
              ✦ {wp.label} — {wp.score}%
            </span>
          )}
          {wp && wp.score > 0 && wp.score < 70 && (
            <span className="badge" style={{
              marginBottom: 8, display: "inline-block",
              background: wp.color === "yellow" ? "rgba(245,158,11,0.15)" : "rgba(239,68,68,0.15)",
              color: wp.color === "yellow" ? "var(--warning)" : "var(--danger)",
            }}>
              {wp.label} — {wp.score}%
            </span>
          )}
        </div>

        <h2 className="display" style={{ fontSize: 22, fontWeight: 700, marginBottom: 6 }}>
          {scholarship.name}
        </h2>
        <p className="text-muted text-small" style={{ marginBottom: 16 }}>
          by {scholarship.provider}
        </p>

        {/* Quick Info Grid */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginBottom: 20 }}>
          {[
            ["💰 Amount", amountLabel + "/year"],
            ["📅 Deadline", daysLeft > 0
              ? `${new Date(scholarship.deadline).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })} (${daysLeft}d left)`
              : "Expired"],
            ["🏷️ Category", scholarship.category],
            ["📍 State", scholarship.state],
            ["📚 Course", scholarship.course],
            ["🎯 Min. CGPA", scholarship.cgpa || "No minimum"],
          ].map(([label, val]) => (
            <div key={label} style={{ background: "var(--bg3)", padding: "10px 14px", borderRadius: 8 }}>
              <div className="text-small" style={{ color: "var(--text3)", marginBottom: 2 }}>{label}</div>
              <div style={{ fontWeight: 600, fontSize: 14 }}>{val}</div>
            </div>
          ))}
        </div>

        {scholarship.income > 0 && (
          <div style={{ background: "var(--bg3)", padding: "10px 14px", borderRadius: 8, marginBottom: 16 }}>
            <span style={{ color: "var(--text3)", fontSize: 13 }}>Max Family Income: </span>
            <span style={{ fontWeight: 600 }}>₹{scholarship.income.toLocaleString()}/year</span>
          </div>
        )}

        <p style={{ color: "var(--text2)", fontSize: 14, lineHeight: 1.7, marginBottom: 20 }}>
          {scholarship.description}
        </p>

        {/* Documents Roadmap */}
        {docs.length > 0 && (
          <div className="docs-roadmap">
            <div className="docs-roadmap-header">
              <div className="docs-roadmap-title"><Icon.document /> Documents Required</div>
              <span className="docs-progress-label">{checkedCount}/{docs.length} ready</span>
            </div>
            <div className="docs-progress-bar">
              <div className="docs-progress-fill" style={{ width: `${docs.length > 0 ? (checkedCount / docs.length) * 100 : 0}%` }} />
            </div>
            <div className="docs-list">
              {docs.map((doc, idx) => {
                const cleanDoc = doc.replace(/【[^】]*】/g, "").trim();
                return (
                  <label key={idx} className={`docs-item ${checkedDocs[idx] ? "checked" : ""}`}>
                    <input type="checkbox" checked={!!checkedDocs[idx]} onChange={() => toggleDoc(idx)} />
                    <span className="docs-step-num">{idx + 1}</span>
                    <span className="docs-item-text">{cleanDoc}</span>
                    {checkedDocs[idx] && <Icon.check />}
                  </label>
                );
              })}
            </div>
          </div>
        )}

        {/* Win Probability Breakdown */}
        {wp && wp.score > 0 && renderWpBreakdown()}

        {/* Win Probability Bar */}
        {wp && wp.score > 0 && (
          <div style={{ marginBottom: 20 }}>
            <div className="progress-row">
              <span>Win Probability</span>
              <span style={{ color: wpColorMap[wp.color], fontWeight: 600 }}>{wp.score}% — {wp.label}</span>
            </div>
            <div className="progress-bar">
              <div className="progress-fill" style={{
                width: `${wp.score}%`,
                background: wp.color === "green" ? "var(--accent2)" : wp.color === "yellow" ? "var(--warning)" : "var(--danger)",
              }} />
            </div>
          </div>
        )}

        {/* Bottom Actions */}
        <div className="flex gap-3" style={{ marginTop: 16 }}>
          <a href={scholarship.link} target="_blank" rel="noreferrer" className="btn btn-primary" style={{ flex: 1, justifyContent: "center" }}>
            Apply Now <Icon.arrow />
          </a>
          {user && (
            <button className={`btn ${saved ? "btn-success" : "btn-secondary"}`} onClick={() => onSave && onSave(scholarship.id)}>
              {saved ? (<><Icon.check /> Saved</>) : (<><Icon.star /> Save</>)}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
