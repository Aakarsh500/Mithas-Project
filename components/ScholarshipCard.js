"use client";

import { memo, useMemo } from "react";
import { Icon } from "./Icons";
import { winProbability } from "@/lib/matchScore";

function ScholarshipCard({ scholarship, user, onSave, onClick }) {
  const saved = user?.saved?.includes(scholarship.id);
  const wp = useMemo(
    () => user?.profile?.category ? winProbability(user.profile, scholarship) : null,
    [user?.profile?.category, user?.profile?.cgpa, user?.profile?.income, user?.profile?.state, user?.profile?.course, scholarship.id]
  );

  const daysLeft = Math.ceil(
    (new Date(scholarship.deadline) - new Date()) / (1000 * 60 * 60 * 24)
  );

  const amountLabel = scholarship.amount >= 100000
    ? `₹${(scholarship.amount / 100000).toFixed(scholarship.amount % 100000 === 0 ? 0 : 1)}L`
    : `₹${(scholarship.amount / 1000).toFixed(0)}K`;

  const deadlineUrgent = daysLeft > 0 && daysLeft <= 30;
  const deadlineLabel = daysLeft > 0
    ? `${daysLeft} days left`
    : "Expired";

  const wpColor = wp
    ? wp.color === "green" ? "var(--accent2)"
      : wp.color === "yellow" ? "var(--warning)"
      : wp.color === "red" ? "var(--danger)"
      : "var(--text3)"
    : null;

  const docsCount = scholarship.documents?.length || 0;

  return (
    <div
      className={`schol-card ${wp && wp.score >= 70 ? "recommended" : ""}`}
      onClick={() => onClick && onClick(scholarship)}
    >
      {wp && wp.score >= 70 && <div className="rec-badge">✦ High Chance</div>}

      {/* ── Top Row: Name + Amount ─────────────── */}
      <div className="schol-card-header">
        <div style={{ flex: 1, minWidth: 0 }}>
          <div className="schol-name">{scholarship.name}</div>
          <div className="schol-provider">{scholarship.provider}</div>
        </div>
        <div className="schol-amount">{amountLabel}</div>
      </div>

      {/* ── Tags ──────────────────────────────── */}
      <div className="schol-meta">
        <span className="badge badge-blue">{scholarship.category}</span>
        <span className="badge badge-orange">
          {scholarship.state === "All India" ? "National" : scholarship.state}
        </span>
        <span className="badge badge-teal">{scholarship.course}</span>
      </div>

      {/* ── Info Row: Deadline + Docs ─────────── */}
      <div className="schol-info-row">
        <span className={`schol-deadline ${deadlineUrgent ? "urgent" : ""}`}>
          <Icon.calendar />
          {deadlineLabel} ·{" "}
          {new Date(scholarship.deadline).toLocaleDateString("en-IN", {
            day: "numeric",
            month: "short",
          })}
        </span>
        {docsCount > 0 && (
          <span className="schol-docs-count">
            <Icon.document /> {docsCount} docs
          </span>
        )}
      </div>

      {/* ── Footer: Win Prob + Actions ────────── */}
      <div className="schol-card-footer" onClick={(e) => e.stopPropagation()}>
        {wp && wp.score > 0 ? (
          <div className="schol-wp-inline" style={{ color: wpColor }}>
            <Icon.target />
            <span className="schol-wp-score">{wp.score}%</span>
            <span className="schol-wp-label">{wp.label}</span>
          </div>
        ) : (
          <div className="schol-wp-inline" style={{ color: "var(--text3)" }}>
            <Icon.target />
            <span className="schol-wp-label">Login to see match</span>
          </div>
        )}

        <div className="schol-card-btns">
          <button
            className="btn btn-primary btn-sm"
            onClick={() => onClick && onClick(scholarship)}
          >
            Details
          </button>
          {user && (
            <button
              className={`btn btn-sm ${saved ? "btn-success" : "btn-ghost"}`}
              onClick={() => onSave && onSave(scholarship.id)}
            >
              {saved ? <Icon.check /> : <Icon.star />}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

export default memo(ScholarshipCard, (prev, next) => {
  // Only re-render if the scholarship, save state, or profile fields change
  return (
    prev.scholarship.id === next.scholarship.id &&
    prev.user?.saved?.includes(prev.scholarship.id) === next.user?.saved?.includes(next.scholarship.id) &&
    prev.user?.profile?.category === next.user?.profile?.category &&
    prev.user?.profile?.cgpa === next.user?.profile?.cgpa &&
    prev.user?.profile?.income === next.user?.profile?.income &&
    prev.user?.profile?.state === next.user?.profile?.state &&
    prev.user?.profile?.course === next.user?.profile?.course
  );
});
