"use client";

import { useState, useEffect } from "react";
import { Icon } from "@/components/Icons";
import Toast from "@/components/Toast";
import { useAuth } from "@/components/AuthProvider";
import { CATEGORIES, STATES, COURSES } from "@/lib/scholarships";

export default function CommunityPage() {
  const { user } = useAuth();
  const [scholarships, setScholarships] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showCreate, setShowCreate] = useState(false);
  const [toast, setToast] = useState(null);
  const [creating, setCreating] = useState(false);
  const [form, setForm] = useState({
    name: "",
    amount: "",
    description: "",
    eligibility: "",
    deadline: "",
    donorName: "",
    category: "General",
    state: "All India",
    course: "Any",
  });

  const fetchScholarships = async () => {
    try {
      const res = await fetch("/api/community");
      const data = await res.json();
      if (data.scholarships) {
        setScholarships(data.scholarships);
      }
    } catch {
      // ignore
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchScholarships();
  }, []);

  const createScholarship = async () => {
    if (!form.name || !form.amount || !form.description || !form.deadline) {
      setToast("Please fill in all required fields.");
      return;
    }
    setCreating(true);
    try {
      const res = await fetch("/api/community", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-user-id": String(user.id),
        },
        body: JSON.stringify({
          ...form,
          donorName: form.donorName || user.name,
          donorEmail: user.email,
        }),
      });
      const data = await res.json();
      if (data.scholarship) {
        setToast("🎉 Micro-scholarship created successfully!");
        setForm({
          name: "",
          amount: "",
          description: "",
          eligibility: "",
          deadline: "",
          donorName: "",
          category: "General",
          state: "All India",
          course: "Any",
        });
        setShowCreate(false);
        fetchScholarships();
      } else {
        setToast(data.error || "Failed to create.");
      }
    } catch {
      setToast("Failed to create. Try again.");
    }
    setCreating(false);
  };

  const toggleInterest = async (scholarshipId) => {
    if (!user) {
      setToast("Please sign in to express interest.");
      return;
    }
    try {
      const res = await fetch("/api/community", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-user-id": String(user.id),
        },
        body: JSON.stringify({
          action: "interest",
          scholarshipId,
        }),
      });
      const data = await res.json();
      if (data.scholarship) {
        setScholarships((prev) =>
          prev.map((s) =>
            s.id === scholarshipId ? data.scholarship : s
          )
        );
      }
    } catch {
      setToast("Failed. Try again.");
    }
  };

  return (
    <div className="section container fade-in">
      {toast && <Toast message={toast} onClose={() => setToast(null)} />}

      {/* ── Header ──────────────────────────────── */}
      <div className="community-hero">
        <div className="community-hero-bg" />
        <div style={{ position: "relative" }}>
          <div className="hero-eyebrow" style={{ marginBottom: 16 }}>
            <Icon.community /> Peer-to-Peer Micro-Scholarships
          </div>
          <h1
            className="display"
            style={{ fontSize: 32, fontWeight: 900, marginBottom: 12 }}
          >
            Community <span style={{ color: "var(--accent)" }}>Grants</span>
          </h1>
          <p
            style={{
              color: "var(--text2)",
              fontSize: 15,
              lineHeight: 1.7,
              maxWidth: 600,
              marginBottom: 24,
            }}
          >
            Alumni, professionals, and community members can create
            hyper-specific, small-scale scholarships. Students can discover and
            express interest in these community-funded opportunities.
          </p>
          {user && (
            <button
              className="btn btn-primary"
              onClick={() => setShowCreate((v) => !v)}
            >
              <Icon.plus />{" "}
              {showCreate ? "Cancel" : "Create a Micro-Scholarship"}
            </button>
          )}
          {!user && (
            <a href="/auth?mode=login" className="btn btn-primary">
              Sign In to Create
            </a>
          )}
        </div>
      </div>

      {/* ── Create Form ────────────────────────── */}
      {showCreate && user && (
        <div className="community-create-card">
          <h3
            className="display"
            style={{ fontSize: 18, fontWeight: 700, marginBottom: 20 }}
          >
            <Icon.heart /> Create Your Micro-Scholarship
          </h3>

          <div className="form-row">
            <div className="form-group">
              <label className="form-label">Scholarship Name *</label>
              <input
                className="form-input"
                placeholder='e.g., "₹5,000 for a female CS student from Jaipur"'
                value={form.name}
                onChange={(e) =>
                  setForm((f) => ({ ...f, name: e.target.value }))
                }
              />
            </div>
            <div className="form-group">
              <label className="form-label">Amount (₹) *</label>
              <input
                className="form-input"
                type="number"
                placeholder="5000"
                value={form.amount}
                onChange={(e) =>
                  setForm((f) => ({ ...f, amount: e.target.value }))
                }
              />
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Description *</label>
            <textarea
              className="form-input"
              rows={3}
              placeholder="Describe your scholarship — who is it for, why are you offering it, and what do you hope the recipient will achieve?"
              value={form.description}
              onChange={(e) =>
                setForm((f) => ({ ...f, description: e.target.value }))
              }
              style={{ resize: "vertical" }}
            />
          </div>

          <div className="form-group">
            <label className="form-label">
              Eligibility Criteria (optional)
            </label>
            <input
              className="form-input"
              placeholder="e.g., Must be first-generation college student"
              value={form.eligibility}
              onChange={(e) =>
                setForm((f) => ({ ...f, eligibility: e.target.value }))
              }
            />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label className="form-label">Deadline *</label>
              <input
                className="form-input"
                type="date"
                value={form.deadline}
                onChange={(e) =>
                  setForm((f) => ({ ...f, deadline: e.target.value }))
                }
              />
            </div>
            <div className="form-group">
              <label className="form-label">
                Your Name (as donor)
              </label>
              <input
                className="form-input"
                placeholder={user.name}
                value={form.donorName}
                onChange={(e) =>
                  setForm((f) => ({ ...f, donorName: e.target.value }))
                }
              />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label className="form-label">Category</label>
              <select
                className="form-input form-select"
                value={form.category}
                onChange={(e) =>
                  setForm((f) => ({ ...f, category: e.target.value }))
                }
              >
                {CATEGORIES.slice(1).map((c) => (
                  <option key={c}>{c}</option>
                ))}
              </select>
            </div>
            <div className="form-group">
              <label className="form-label">State</label>
              <select
                className="form-input form-select"
                value={form.state}
                onChange={(e) =>
                  setForm((f) => ({ ...f, state: e.target.value }))
                }
              >
                {STATES.map((s) => (
                  <option key={s}>{s}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Course</label>
            <select
              className="form-input form-select"
              value={form.course}
              onChange={(e) =>
                setForm((f) => ({ ...f, course: e.target.value }))
              }
            >
              {COURSES.map((c) => (
                <option key={c}>{c}</option>
              ))}
            </select>
          </div>

          <button
            className="btn btn-primary w-full"
            style={{ justifyContent: "center" }}
            onClick={createScholarship}
            disabled={creating}
          >
            {creating ? "Creating..." : "🚀 Publish Micro-Scholarship"}
          </button>
        </div>
      )}

      {/* ── Stats ──────────────────────────────── */}
      <div className="community-stats">
        <div className="community-stat">
          <div className="community-stat-value">{scholarships.length}</div>
          <div className="community-stat-label">Community Grants</div>
        </div>
        <div className="community-stat">
          <div className="community-stat-value">
            ₹
            {scholarships.length > 0
              ? (
                  scholarships.reduce((sum, s) => sum + s.amount, 0) / 1000
                ).toFixed(0) + "K"
              : "0"}
          </div>
          <div className="community-stat-label">Total Funding</div>
        </div>
        <div className="community-stat">
          <div className="community-stat-value">
            {scholarships.reduce(
              (sum, s) => sum + (s.interested?.length || 0),
              0
            )}
          </div>
          <div className="community-stat-label">Interests Expressed</div>
        </div>
      </div>

      {/* ── Grid ───────────────────────────────── */}
      {loading ? (
        <div style={{ textAlign: "center", padding: 60, color: "var(--text2)" }}>
          Loading community scholarships...
        </div>
      ) : scholarships.length === 0 ? (
        <div className="empty-state">
          <div className="empty-state-icon">🤝</div>
          <div className="empty-state-title">
            No community scholarships yet
          </div>
          <div className="empty-state-text">
            Be the first to create a micro-scholarship and help a student
            achieve their dreams!
          </div>
        </div>
      ) : (
        <div className="community-grid">
          {scholarships
            .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
            .map((s) => {
              const isInterested = user && s.interested?.includes(user.id);
              const daysLeft = Math.ceil(
                (new Date(s.deadline) - new Date()) / (1000 * 60 * 60 * 24)
              );

              return (
                <div key={s.id} className="community-card">
                  <div className="community-card-top">
                    <div className="community-card-donor">
                      <div className="community-donor-avatar">
                        {(s.donorName || "A")[0]}
                      </div>
                      <div>
                        <div className="community-donor-name">
                          {s.donorName || "Anonymous"}
                        </div>
                        <div className="community-donor-label">Donor</div>
                      </div>
                    </div>
                    <div className="community-card-amount">
                      ₹{s.amount.toLocaleString()}
                    </div>
                  </div>

                  <h4 className="community-card-title">{s.name}</h4>
                  <p className="community-card-desc">{s.description}</p>

                  {s.eligibility && (
                    <div className="community-card-eligibility">
                      <Icon.shield /> {s.eligibility}
                    </div>
                  )}

                  <div className="schol-meta" style={{ marginTop: 12 }}>
                    <span className="badge badge-blue">{s.category}</span>
                    <span className="badge badge-orange">
                      {s.state === "All India" ? "National" : s.state}
                    </span>
                    <span className="badge badge-teal">{s.course}</span>
                  </div>

                  <div className="community-card-footer">
                    <div className="schol-deadline">
                      <Icon.calendar />{" "}
                      {daysLeft > 0
                        ? `${daysLeft} days left`
                        : "Deadline passed"}
                    </div>
                    <div className="community-interest-count">
                      <Icon.heart /> {s.interested?.length || 0} interested
                    </div>
                  </div>

                  <button
                    className={`btn w-full ${
                      isInterested ? "btn-success" : "btn-secondary"
                    }`}
                    style={{ justifyContent: "center", marginTop: 12 }}
                    onClick={() => toggleInterest(s.id)}
                  >
                    {isInterested ? (
                      <>
                        <Icon.heartFilled /> Interested ✓
                      </>
                    ) : (
                      <>
                        <Icon.heart /> Express Interest
                      </>
                    )}
                  </button>
                </div>
              );
            })}
        </div>
      )}
    </div>
  );
}
