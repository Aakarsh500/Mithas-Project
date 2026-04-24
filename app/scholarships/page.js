"use client";

import { useState, useMemo, useEffect } from "react";
import dynamic from "next/dynamic";
import { Icon } from "@/components/Icons";
import ScholarshipCard from "@/components/ScholarshipCard";
import Toast from "@/components/Toast";
import { useAuth } from "@/components/AuthProvider";
import { SCHOLARSHIPS, CATEGORIES, STATES, COURSES } from "@/lib/scholarships";
import { winProbability } from "@/lib/matchScore";

// Lazy-load modal — only needed when user clicks a card
const ScholarshipModal = dynamic(() => import("@/components/ScholarshipModal"), { ssr: false });

export default function ScholarshipsPage() {
  const { user, setUser } = useAuth();
  const [query, setQuery] = useState("");
  const [filterCat, setFilterCat] = useState("All");
  const [filterState, setFilterState] = useState("All India");
  const [filterCourse, setFilterCourse] = useState("Any");
  const [sortBy, setSortBy] = useState("match");
  const [selected, setSelected] = useState(null);
  const [toast, setToast] = useState(null);
  const [showFilters, setShowFilters] = useState(false);
  const [displayCount, setDisplayCount] = useState(20);

  useEffect(() => {
    setDisplayCount(20);
  }, [query, filterCat, filterState, filterCourse, sortBy]);

  const onSave = (id) => {
    if (!user) return;
    const userId = user.id;
    const wasSavedLocal = user.saved?.includes(id);
    setToast(wasSavedLocal ? "Removed from saved." : "Scholarship saved!");

    setUser((prevUser) => {
      if (!prevUser) return prevUser;
      const wasSaved = prevUser.saved?.includes(id);
      const newSaved = wasSaved
        ? (prevUser.saved || []).filter((s) => s !== id)
        : [...(prevUser.saved || []), id];
      const updatedUser = { ...prevUser, saved: newSaved };
      localStorage.setItem("scholarspot_user", JSON.stringify(updatedUser));
      return updatedUser;
    });

    fetch("/api/profile", {
      method: "POST",
      headers: { "Content-Type": "application/json", "x-user-id": String(userId) },
      body: JSON.stringify({ scholarshipId: id }),
    }).catch(() => {});
  };

  // Compute win probability ONCE per scholarship, cached until profile changes
  const wpScores = useMemo(() => {
    const map = new Map();
    if (!user?.profile?.category) return map;
    for (const s of SCHOLARSHIPS) {
      map.set(s.id, winProbability(user.profile, s));
    }
    return map;
  }, [user?.profile?.category, user?.profile?.cgpa, user?.profile?.income, user?.profile?.state, user?.profile?.course]);

  const { matchedScholarships, otherScholarships } = useMemo(() => {
    const q = query.toLowerCase();
    const filtered = SCHOLARSHIPS.filter((s) => {
      if (q && !s.name.toLowerCase().includes(q) && !s.provider.toLowerCase().includes(q) && !s.description.toLowerCase().includes(q)) return false;
      if (filterCat !== "All" && s.category !== filterCat && s.category !== "General") return false;
      if (filterState !== "All India" && s.state !== "All India" && s.state !== filterState) return false;
      if (filterCourse !== "Any" && s.course !== "Any" && !s.course.toLowerCase().includes(filterCourse.toLowerCase())) return false;
      return true;
    });

    filtered.sort((a, b) => {
      if (sortBy === "match" && wpScores.size > 0) return (wpScores.get(b.id)?.score || 0) - (wpScores.get(a.id)?.score || 0);
      if (sortBy === "amount") return b.amount - a.amount;
      if (sortBy === "deadline") return new Date(a.deadline) - new Date(b.deadline);
      return 0;
    });

    if (wpScores.size > 0) {
      return {
        matchedScholarships: filtered.filter((s) => (wpScores.get(s.id)?.score || 0) >= 50),
        otherScholarships: filtered.filter((s) => (wpScores.get(s.id)?.score || 0) < 50),
      };
    }
    return { matchedScholarships: [], otherScholarships: filtered };
  }, [query, filterCat, filterState, filterCourse, sortBy, wpScores]);

  const resetFilters = () => {
    setQuery("");
    setFilterCat("All");
    setFilterState("All India");
    setFilterCourse("Any");
    setSortBy("match");
  };

  const hasActiveFilters =
    query || filterCat !== "All" || filterState !== "All India" || filterCourse !== "Any";

  return (
    <div className="section container fade-in">
      {toast && <Toast message={toast} onClose={() => setToast(null)} />}
      {selected && (
        <ScholarshipModal
          scholarship={selected}
          user={user}
          onSave={onSave}
          onClose={() => setSelected(null)}
        />
      )}

      <div className="section-header">
        <h2 className="section-title">
          Browse <span>Scholarships</span>
        </h2>
        <button
          className="btn btn-ghost btn-sm mobile-filter-toggle"
          onClick={() => setShowFilters((v) => !v)}
        >
          <Icon.filter /> Filters
        </button>
      </div>

      <div className="scholarships-layout">
        {/* ── Sidebar ──────────────────────────────── */}
        <aside
          className={`scholarships-sidebar ${!showFilters ? "mobile-hidden" : ""}`}
        >
          <div className="filter-card">
            <h3>
              <Icon.filter /> Filters
            </h3>

            <div className="filter-section">
              <label>Search</label>
              <div className="filter-search-wrap">
                <Icon.search />
                <input
                  className="form-input"
                  placeholder="Search scholarships…"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                />
              </div>
            </div>

            <div className="filter-section">
              <label>Category</label>
              <select
                className="form-input form-select"
                value={filterCat}
                onChange={(e) => setFilterCat(e.target.value)}
              >
                {CATEGORIES.map((c) => (
                  <option key={c}>{c}</option>
                ))}
              </select>
            </div>

            <div className="filter-section">
              <label>State</label>
              <select
                className="form-input form-select"
                value={filterState}
                onChange={(e) => setFilterState(e.target.value)}
              >
                {STATES.map((s) => (
                  <option key={s}>{s}</option>
                ))}
              </select>
            </div>

            <div className="filter-section">
              <label>Course</label>
              <select
                className="form-input form-select"
                value={filterCourse}
                onChange={(e) => setFilterCourse(e.target.value)}
              >
                {COURSES.map((c) => (
                  <option key={c}>{c}</option>
                ))}
              </select>
            </div>

            <div className="filter-section">
              <label>Sort By</label>
              <select
                className="form-input form-select"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
              >
                <option value="match">Win Probability</option>
                <option value="amount">Highest Amount</option>
                <option value="deadline">Earliest Deadline</option>
              </select>
            </div>

            {hasActiveFilters && (
              <button
                className="btn btn-ghost btn-sm w-full filter-reset"
                style={{ justifyContent: "center" }}
                onClick={resetFilters}
              >
                <Icon.close /> Clear Filters
              </button>
            )}
          </div>

          {!user && (
            <div
              style={{
                marginTop: 16,
                background: "rgba(61,126,255,0.08)",
                border: "1px solid rgba(61,126,255,0.2)",
                borderRadius: 10,
                padding: "14px 16px",
                fontSize: 13,
                color: "var(--text2)",
                display: "flex",
                alignItems: "center",
                gap: 10,
                lineHeight: 1.5,
              }}
            >
              <Icon.target /> Sign in to see Win Probability scores for each
              scholarship!
            </div>
          )}
        </aside>

        {/* ── Main Content ─────────────────────────── */}
        <main>
          {matchedScholarships.length > 0 && (
            <div className="reco-section">
              <div className="reco-header">
                <span style={{ fontSize: 20 }}>✦</span>
                <h3>
                  <span className="reco-glow">Your Best Chances</span>
                </h3>
                <span className="badge badge-teal" style={{ marginLeft: 8 }}>
                  {matchedScholarships.length} matches
                </span>
              </div>
              <div className="reco-grid">
                {matchedScholarships.map((s) => (
                  <ScholarshipCard
                    key={s.id}
                    scholarship={s}
                    user={user}
                    onSave={onSave}
                    onClick={setSelected}
                  />
                ))}
              </div>
              <div className="divider" />
            </div>
          )}

          {otherScholarships.length > 0 ? (
            <div className="results-count">
              Showing {otherScholarships.length} other scholarships
            </div>
          ) : (
            matchedScholarships.length > 0 && (
              <div className="results-count" style={{ marginBottom: 16 }}>
                No other scholarships found matching your filters.
              </div>
            )
          )}

          <div className="schol-grid">
            {otherScholarships.slice(0, displayCount).map((s) => (
              <ScholarshipCard
                key={s.id}
                scholarship={s}
                user={user}
                onSave={onSave}
                onClick={setSelected}
              />
            ))}
            {otherScholarships.length === 0 && matchedScholarships.length === 0 && (
              <div className="empty-state" style={{ gridColumn: "1/-1" }}>
                <div className="empty-state-icon">🔍</div>
                <div className="empty-state-title">No scholarships found</div>
                <div className="empty-state-text">
                  Try adjusting your filters or search query.
                </div>
                <button className="btn btn-ghost btn-sm" onClick={resetFilters}>
                  Clear Filters
                </button>
              </div>
            )}
          </div>

          {displayCount < otherScholarships.length && (
            <div style={{ textAlign: "center", marginTop: 24, paddingBottom: 24 }}>
              <button 
                className="btn btn-primary" 
                onClick={() => setDisplayCount(d => d + 20)}
              >
                Load More
              </button>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
