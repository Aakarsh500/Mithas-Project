"use client";

import Link from "next/link";
import { Icon } from "@/components/Icons";
import ScholarshipCard from "@/components/ScholarshipCard";
import { SCHOLARSHIPS } from "@/lib/scholarships";

export default function HomePage() {
  return (
    <div className="fade-in">
      <div className="hero">
        <div className="hero-bg" />
        <div className="hero-grid" />
        <div className="hero-content">
          <div className="hero-eyebrow">
            <Icon.grad /> India&apos;s Scholarship Discovery Platform
          </div>
          <h1 className="hero-title">
            Designed to Match Your <em>Ambition</em>
          </h1>
          <p className="hero-subtitle">
            Scholar-Spot aggregates 1000+ scholarships and matches you with
            opportunities you actually qualify for. Stop searching. Start
            winning.
          </p>
          <div className="hero-actions">
            <Link
              href="/auth?mode=register"
              className="btn btn-primary"
              style={{ padding: "12px 28px", fontSize: 15 }}
            >
              Get Started Free <Icon.arrow />
            </Link>
            <Link
              href="/scholarships"
              className="btn btn-ghost"
              style={{ padding: "12px 28px", fontSize: 15 }}
            >
              Browse Scholarships
            </Link>
          </div>
        </div>
      </div>

      <div className="section container">
        <div className="section-header">
          <h2 className="section-title">
            How Scholar-Spot <span>Works</span>
          </h2>
        </div>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
            gap: 16,
          }}
        >
          {[
            [
              "01",
              "Create Your Profile",
              "Add your academic details, category, state, income, and course preference.",
            ],
            [
              "02",
              "Win Probability Scoring",
              "Our AI scores every scholarship with a predictive win-probability based on your academic overperformance and competition.",
            ],
            [
              "03",
              "Save & Track Progress",
              "Bookmark scholarships you qualify for and track your document preparation progress with our interactive checklist.",
            ],
            [
              "04",
              "Smart Document Roadmap",
              "Track all required documents across saved scholarships with a visual timeline and deadline alerts.",
            ],
          ].map(([n, t, d]) => (
            <div
              key={n}
              className="card"
              style={{ position: "relative", overflow: "hidden" }}
            >
              <div
                style={{
                  fontFamily: "var(--font-display), Fraunces, serif",
                  fontSize: 48,
                  fontWeight: 900,
                  color: "var(--border)",
                  position: "absolute",
                  top: -4,
                  right: 12,
                  lineHeight: 1,
                }}
              >
                {n}
              </div>
              <div
                style={{
                  fontFamily: "var(--font-display), Fraunces, serif",
                  fontSize: 16,
                  fontWeight: 700,
                  marginBottom: 8,
                }}
              >
                {t}
              </div>
              <p
                style={{
                  fontSize: 13,
                  color: "var(--text2)",
                  lineHeight: 1.6,
                }}
              >
                {d}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* ── Community Teaser ───────────────────────── */}
      <div className="section container" style={{ paddingTop: 0 }}>
        <div
          className="community-teaser"
        >
          <div className="community-teaser-content">
            <div className="hero-eyebrow" style={{ marginBottom: 12 }}>
              <Icon.community /> New Feature
            </div>
            <h3
              className="display"
              style={{ fontSize: 22, fontWeight: 700, marginBottom: 8 }}
            >
              Community Micro-Scholarships
            </h3>
            <p
              style={{
                color: "var(--text2)",
                fontSize: 14,
                lineHeight: 1.7,
                marginBottom: 16,
                maxWidth: 500,
              }}
            >
              Alumni and community members can now create small, hyper-specific
              grants for students. Democratizing philanthropy — one scholarship
              at a time.
            </p>
            <Link href="/community" className="btn btn-primary">
              Explore Community Grants <Icon.arrow />
            </Link>
          </div>
        </div>
      </div>

      <div className="section container" style={{ paddingTop: 0 }}>
        <div className="section-header">
          <h2 className="section-title">
            Featured <span>Scholarships</span>
          </h2>
          <Link href="/scholarships" className="btn btn-ghost btn-sm">
            View All
          </Link>
        </div>
        <div className="schol-grid">
          {SCHOLARSHIPS.slice(0, 3).map((s) => (
            <ScholarshipCard
              key={s.id}
              scholarship={s}
              user={null}
              onSave={() => {}}
              onClick={() => {}}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
