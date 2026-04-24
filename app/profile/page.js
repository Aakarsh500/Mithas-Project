"use client";

import { useState, useEffect, useMemo } from "react";
import { useRouter } from "next/navigation";
import { Icon } from "@/components/Icons";
import ScholarshipCard from "@/components/ScholarshipCard";
import Toast from "@/components/Toast";
import { useAuth } from "@/components/AuthProvider";
import { SCHOLARSHIPS, CATEGORIES, STATES, COURSES } from "@/lib/scholarships";
import { winProbability } from "@/lib/matchScore";

// Lazy-load modal — only needed when user clicks a card
import ScholarshipModal from "@/components/ScholarshipModal";

// ── Document inference engine ─────────────────────────
// Infers required documents based on each scholarship's eligibility criteria.
// WHY each document: keyed to the scholarship property that triggers it.
function inferDocuments(savedScholarships) {
  const docMap = {};

  const addDoc = (name, scholarship, reason) => {
    if (!docMap[name]) {
      docMap[name] = { scholarships: [], earliestDeadline: null, reason };
    }
    docMap[name].scholarships.push(scholarship);
    const dl = new Date(scholarship.deadline);
    if (!docMap[name].earliestDeadline || dl < docMap[name].earliestDeadline) {
      docMap[name].earliestDeadline = dl;
    }
  };

  savedScholarships.forEach((s) => {
    const tags = s.tags || [];

    // ── Universal documents (required by all govt/private scholarship portals) ──
    addDoc("Aadhar Card / ID Proof", s, "Required for identity verification on all scholarship portals");
    addDoc("Mark Sheets (Latest)", s, "Academic records required to verify eligibility criteria");
    addDoc("Passport Size Photographs", s, "Required for application form submission");
    addDoc("Bank Account Details / Passbook", s, "Required for direct benefit transfer (DBT) of scholarship amount");

    // ── Income-based (only when scholarship has an income ceiling) ──
    if (s.income > 0) {
      addDoc("Income Certificate", s, `Scholarship requires family income ≤ ₹${s.income.toLocaleString()}/year`);
    }

    // ── Category-specific (only when scholarship targets a specific category) ──
    if (s.category === "SC") addDoc("SC Caste Certificate", s, "Scholarship is reserved for Scheduled Caste students");
    else if (s.category === "ST") addDoc("ST Caste Certificate", s, "Scholarship is reserved for Scheduled Tribe students");
    else if (s.category === "OBC") addDoc("OBC / Non-Creamy Layer Certificate", s, "Scholarship is reserved for OBC (NCL) students");
    else if (s.category === "Minority") addDoc("Minority Community Certificate", s, "Scholarship is reserved for minority community students");
    else if (s.category === "Differently-abled") addDoc("Disability Certificate (≥40%)", s, "Scholarship requires proof of ≥40% disability");

    // ── State-specific (only when scholarship requires domicile) ──
    if (s.state !== "All India") {
      addDoc("Domicile Certificate", s, `Scholarship requires domicile of ${s.state}`);
    }

    // ── Course-specific ──
    if (s.course === "Engineering" || s.course === "Medical") {
      addDoc("College/Institution Admission Letter", s, `Required to confirm enrollment in ${s.course} program`);
    }

    // ── Tags-based (scholarship-specific requirements) ──
    if (tags.includes("defence")) addDoc("Ex-Serviceman / CAPF Certificate", s, "Scholarship is for wards of defence/paramilitary personnel");
    if (tags.includes("women") || tags.includes("girls")) addDoc("Gender Declaration / ID", s, "Scholarship is specifically for female students");
    if (tags.includes("gate") || tags.includes("jrf")) addDoc("GATE / NET Score Card", s, "Scholarship requires GATE/NET qualification");
    if (tags.includes("abroad") || tags.includes("loan")) addDoc("University Admission Letter (Abroad)", s, "Scholarship is for students admitted to foreign universities");
    if (tags.includes("orphan")) addDoc("Orphan / Single Parent Certificate", s, "Scholarship is for orphans or single-parent children");
    if (tags.includes("research") || tags.includes("fellowship")) addDoc("Research Proposal / Synopsis", s, "Fellowship requires a research plan submission");
  });

  // Convert to sorted array by earliest deadline
  return Object.entries(docMap)
    .map(([name, data]) => ({
      name,
      reason: data.reason,
      scholarshipCount: data.scholarships.length,
      scholarshipNames: data.scholarships.map((s) => s.name),
      earliestDeadline: data.earliestDeadline,
      daysLeft: Math.ceil(
        (data.earliestDeadline - new Date()) / (1000 * 60 * 60 * 24)
      ),
    }))
    .sort((a, b) => a.earliestDeadline - b.earliestDeadline);
}

export default function ProfilePage() {
  const router = useRouter();
  const { user, loading: authLoading, refreshUser, setUser } = useAuth();
  const [tab, setTab] = useState("profile");
  const [profile, setProfile] = useState({});
  const [editing, setEditing] = useState(false);
  const [toast, setToast] = useState(null);
  const [saving, setSaving] = useState(false);
  const [selected, setSelected] = useState(null);
  const [checklist, setChecklist] = useState({});

  useEffect(() => {
    if (!authLoading && !user) {
      router.push("/auth?mode=login");
    }
  }, [authLoading, user, router]);

  useEffect(() => {
    if (user?.profile) {
      setProfile({ ...user.profile });
      if (!user.profile.category) {
        setEditing(true);
      }
    }
    if (user?.checklist) {
      setChecklist({ ...user.checklist });
    }
  }, [user]);

  const savedSchols = useMemo(
    () => SCHOLARSHIPS.filter((s) => user?.saved?.includes(s.id)),
    [user?.saved]
  );

  const recommendations = useMemo(() => {
    if (!user?.profile?.category) return [];
    const wpMap = new Map();
    for (const s of SCHOLARSHIPS) {
      wpMap.set(s.id, winProbability(user.profile, s));
    }
    return SCHOLARSHIPS
      .filter((s) => (wpMap.get(s.id)?.score || 0) >= 50)
      .sort((a, b) => (wpMap.get(b.id)?.score || 0) - (wpMap.get(a.id)?.score || 0));
  }, [user?.profile?.category, user?.profile?.cgpa, user?.profile?.income, user?.profile?.state, user?.profile?.course]);

  const roadmapDocs = useMemo(() => inferDocuments(savedSchols), [savedSchols]);

  if (authLoading || !user) {
    return (
      <div className="section container" style={{ textAlign: "center", padding: "100px 24px" }}>
        <div style={{ fontSize: 16, color: "var(--text2)" }}>Loading...</div>
      </div>
    );
  }

  const saveProfile = async () => {
    setSaving(true);
    try {
      const res = await fetch("/api/profile", {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          "x-user-id": String(user.id),
        },
        body: JSON.stringify(profile),
      });
      const data = await res.json();
      if (data.user) {
        await refreshUser();
        setEditing(false);
        setToast("Profile saved!");
      }
    } catch {
      setToast("Failed to save profile.");
    }
    setSaving(false);
  };

  const onSave = (id) => {
    const userId = user.id;
    const wasSavedLocal = user.saved?.includes(id);
    setToast(wasSavedLocal ? "Removed from saved." : "Scholarship saved!");

    setUser((prevUser) => {
      const wasSaved = prevUser.saved?.includes(id);
      const newSaved = wasSaved
        ? (prevUser.saved || []).filter((s) => s !== id)
        : [...(prevUser.saved || []), id];
      const updatedUser = { ...prevUser, saved: newSaved };
      localStorage.setItem("scholarspot_user", JSON.stringify(updatedUser));
      return updatedUser;
    });

    // Fire-and-forget API call
    fetch("/api/profile", {
      method: "POST",
      headers: { "Content-Type": "application/json", "x-user-id": String(userId) },
      body: JSON.stringify({ scholarshipId: id }),
    }).catch(() => {});
  };

  const toggleCheckItem = async (docName) => {
    const updated = { ...checklist, [docName]: !checklist[docName] };
    setChecklist(updated);
    try {
      await fetch("/api/profile", {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          "x-user-id": String(user.id),
        },
        body: JSON.stringify({ checklist: { [docName]: updated[docName] } }),
      });
    } catch {
      // Silently fail — local state is still updated
    }
  };


  const completedCount = roadmapDocs.filter((d) => checklist[d.name]).length;
  const totalDocs = roadmapDocs.length;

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

      <div className="profile-header">
        <div className="profile-avatar">{user.name[0]}</div>
        <div className="profile-info">
          <h2>{user.name}</h2>
          <p>
            {user.email} ·{" "}
            {user.profile?.college || "Add college in profile"}
          </p>
          <div className="flex gap-2 mt-2">
            {user.profile?.category && (
              <span className="badge badge-blue">{user.profile.category}</span>
            )}
            {user.profile?.state && (
              <span className="badge badge-orange">{user.profile.state}</span>
            )}
            {user.profile?.course && (
              <span className="badge badge-teal">{user.profile.course}</span>
            )}
          </div>
        </div>
      </div>

      <div className="tabs">
        {["profile", "recommendations", "saved", "roadmap"].map((t) => (
          <button
            key={t}
            className={`tab ${tab === t ? "active" : ""}`}
            onClick={() => setTab(t)}
          >
            {t === "profile"
              ? "My Profile"
              : t === "recommendations"
              ? `Picks (${recommendations.length})`
              : t === "saved"
              ? `Saved (${user.saved?.length || 0})`
              : `Roadmap (${savedSchols.length})`}
          </button>
        ))}
      </div>

      {tab === "profile" && (
        <div className="card">
          <div className="flex justify-between items-center mb-4">
            <h3
              className="display"
              style={{ fontSize: 18, fontWeight: 700 }}
            >
              Academic Profile
            </h3>
            {!editing && (
              <button
                className="btn btn-ghost btn-sm"
                onClick={() => setEditing(true)}
              >
                <Icon.edit /> Edit
              </button>
            )}
          </div>
          {editing ? (
            <>
              <div className="form-row">
                <div className="form-group">
                  <label className="form-label">Full Name</label>
                  <input
                    className="form-input"
                    value={user.name}
                    readOnly
                    style={{ opacity: 0.6 }}
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Date of Birth</label>
                  <input
                    className="form-input"
                    type="date"
                    value={profile.dob || ""}
                    onChange={(e) =>
                      setProfile((p) => ({ ...p, dob: e.target.value }))
                    }
                  />
                </div>
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label className="form-label">Category</label>
                  <select
                    className="form-input form-select"
                    value={profile.category || ""}
                    onChange={(e) =>
                      setProfile((p) => ({
                        ...p,
                        category: e.target.value,
                      }))
                    }
                  >
                    <option value="">Select category</option>
                    {CATEGORIES.slice(1).map((c) => (
                      <option key={c}>{c}</option>
                    ))}
                  </select>
                </div>
                <div className="form-group">
                  <label className="form-label">State of Domicile</label>
                  <select
                    className="form-input form-select"
                    value={profile.state || ""}
                    onChange={(e) =>
                      setProfile((p) => ({
                        ...p,
                        state: e.target.value,
                      }))
                    }
                  >
                    <option value="">Select state</option>
                    {STATES.map((s) => (
                      <option key={s}>{s}</option>
                    ))}
                  </select>
                </div>
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label className="form-label">Course / Stream</label>
                  <select
                    className="form-input form-select"
                    value={profile.course || ""}
                    onChange={(e) =>
                      setProfile((p) => ({
                        ...p,
                        course: e.target.value,
                      }))
                    }
                  >
                    <option value="">Select course</option>
                    {COURSES.slice(1).map((c) => (
                      <option key={c}>{c}</option>
                    ))}
                  </select>
                </div>
                <div className="form-group">
                  <label className="form-label">
                    Annual Family Income (₹)
                  </label>
                  <input
                    className="form-input"
                    type="number"
                    placeholder="250000"
                    value={profile.income || ""}
                    onChange={(e) =>
                      setProfile((p) => ({
                        ...p,
                        income: Number(e.target.value),
                      }))
                    }
                  />
                </div>
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label className="form-label">CGPA / Percentage</label>
                  <input
                    className="form-input"
                    type="number"
                    step="0.1"
                    min="0"
                    max="10"
                    placeholder="8.5"
                    value={profile.cgpa || ""}
                    onChange={(e) =>
                      setProfile((p) => ({
                        ...p,
                        cgpa: Number(e.target.value),
                      }))
                    }
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">College / Institution</label>
                  <input
                    className="form-input"
                    placeholder="Your college name"
                    value={profile.college || ""}
                    onChange={(e) =>
                      setProfile((p) => ({
                        ...p,
                        college: e.target.value,
                      }))
                    }
                  />
                </div>
              </div>
              <div className="form-group">
                <label className="form-label">Phone</label>
                <input
                  className="form-input"
                  type="tel"
                  placeholder="9876543210"
                  value={profile.phone || ""}
                  onChange={(e) =>
                    setProfile((p) => ({
                      ...p,
                      phone: e.target.value,
                    }))
                  }
                />
              </div>
              <button
                className="btn btn-primary"
                onClick={saveProfile}
                disabled={saving}
              >
                <Icon.check /> {saving ? "Saving..." : "Save Profile"}
              </button>
            </>
          ) : (
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))",
                gap: 12,
              }}
            >
              {[
                ["Category", profile.category],
                ["State", profile.state],
                ["Course", profile.course],
                [
                  "Family Income",
                  profile.income
                    ? `₹${Number(profile.income).toLocaleString()}`
                    : "—",
                ],
                ["CGPA", profile.cgpa || "—"],
                ["College", profile.college || "—"],
                ["Phone", profile.phone || "—"],
              ].map(
                ([l, v]) =>
                  v && (
                    <div
                      key={l}
                      style={{
                        background: "var(--bg3)",
                        padding: "10px 14px",
                        borderRadius: 8,
                      }}
                    >
                      <div
                        style={{
                          fontSize: 11,
                          color: "var(--text3)",
                          textTransform: "uppercase",
                          letterSpacing: "0.5px",
                          marginBottom: 4,
                        }}
                      >
                        {l}
                      </div>
                      <div style={{ fontWeight: 600 }}>{v}</div>
                    </div>
                  )
              )}
            </div>
          )}
        </div>
      )}

      {tab === "recommendations" && (
        <div>
          {!user.profile?.category ? (
            <div className="empty-state">
              <div className="empty-state-icon">🤖</div>
              <div className="empty-state-title">Complete your profile</div>
              <div className="empty-state-text">
                Fill in your academic details to get personalised
                recommendations!
              </div>
              <button
                className="btn btn-primary"
                onClick={() => {
                  setTab("profile");
                  setEditing(true);
                }}
              >
                Update Profile
              </button>
            </div>
          ) : (
            <>
              <div
                style={{
                  background: "rgba(0,229,176,0.06)",
                  border: "1px solid rgba(0,229,176,0.2)",
                  borderRadius: 10,
                  padding: "12px 16px",
                  marginBottom: 20,
                  fontSize: 13,
                  color: "var(--text2)",
                  display: "flex",
                  alignItems: "center",
                  gap: 8,
                }}
              >
                🤖 {recommendations.length} scholarships scored ≥50% win
                probability with your profile.
              </div>
              <div className="schol-grid">
                {recommendations.map((s) => (
                  <ScholarshipCard
                    key={s.id}
                    scholarship={s}
                    user={user}
                    onSave={onSave}
                    onClick={setSelected}
                  />
                ))}
                {recommendations.length === 0 && (
                  <div className="empty-state" style={{ gridColumn: "1/-1" }}>
                    <div className="empty-state-icon">🔍</div>
                    <div className="empty-state-title">No matches yet</div>
                    <div className="empty-state-text">
                      No high-match scholarships found. Try updating your
                      profile.
                    </div>
                  </div>
                )}
              </div>
            </>
          )}
        </div>
      )}

      {tab === "saved" && (
        <div>
          {savedSchols.length === 0 ? (
            <div className="empty-state">
              <div className="empty-state-icon">🔖</div>
              <div className="empty-state-title">No saved scholarships</div>
              <div className="empty-state-text">
                Browse scholarships and save the ones you&apos;re interested in!
              </div>
              <button
                className="btn btn-primary"
                onClick={() => router.push("/scholarships")}
              >
                Browse Scholarships
              </button>
            </div>
          ) : (
            <div className="schol-grid">
              {savedSchols.map((s) => (
                <ScholarshipCard
                  key={s.id}
                  scholarship={s}
                  user={user}
                  onSave={onSave}
                  onClick={setSelected}
                />
              ))}
            </div>
          )}
        </div>
      )}

      {/* ── Roadmap Tab ────────────────────────────── */}
      {tab === "roadmap" && (
        <div>
          {savedSchols.length === 0 ? (
            <div className="empty-state">
              <div className="empty-state-icon">🗺️</div>
              <div className="empty-state-title">No saved scholarships</div>
              <div className="empty-state-text">
                Save some scholarships first, and we&apos;ll create a smart
                document roadmap for you!
              </div>
              <button
                className="btn btn-primary"
                onClick={() => router.push("/scholarships")}
              >
                Browse Scholarships
              </button>
            </div>
          ) : (
            <>
              {/* Progress Overview */}
              <div className="roadmap-overview">
                <div className="roadmap-overview-left">
                  <Icon.roadmap />
                  <div>
                    <div style={{ fontWeight: 700, fontSize: 16 }}>
                      Document Roadmap
                    </div>
                    <div style={{ fontSize: 13, color: "var(--text2)", marginTop: 2 }}>
                      {completedCount} of {totalDocs} documents ready ·{" "}
                      {savedSchols.length} scholarships tracked
                    </div>
                  </div>
                </div>
                <div className="roadmap-progress-ring">
                  <span className="roadmap-progress-text">
                    {totalDocs > 0
                      ? Math.round((completedCount / totalDocs) * 100)
                      : 0}
                    %
                  </span>
                </div>
              </div>

              <div className="progress-bar" style={{ marginBottom: 16 }}>
                <div
                  className="progress-fill"
                  style={{
                    width: `${
                      totalDocs > 0 ? (completedCount / totalDocs) * 100 : 0
                    }%`,
                    background: "var(--accent2)",
                  }}
                />
              </div>

              <div
                style={{
                  background: "rgba(61,126,255,0.06)",
                  border: "1px solid rgba(61,126,255,0.15)",
                  borderRadius: 8,
                  padding: "10px 14px",
                  marginBottom: 24,
                  fontSize: 12,
                  color: "var(--text3)",
                  lineHeight: 1.6,
                }}
              >
                ℹ️ Documents are inferred from each scholarship&apos;s <strong>eligibility criteria</strong> (category, income ceiling, state domicile, course type, and special tags). The deadline shown is the <strong>earliest application deadline</strong> among scholarships requiring that document. Always verify requirements on the official scholarship portal.
              </div>

              {/* Timeline */}
              <div className="roadmap-timeline">
                {roadmapDocs.map((doc, i) => {
                  const isCompleted = !!checklist[doc.name];
                  const isUrgent = doc.daysLeft <= 30 && doc.daysLeft > 0;
                  const isPast = doc.daysLeft <= 0;

                  return (
                    <div
                      key={doc.name}
                      className={`roadmap-item ${isCompleted ? "completed" : ""} ${isUrgent ? "urgent" : ""}`}
                    >
                      <div className="roadmap-item-line">
                        <div
                          className={`roadmap-dot ${isCompleted ? "done" : isUrgent ? "urgent" : ""}`}
                          onClick={() => toggleCheckItem(doc.name)}
                        >
                          {isCompleted && <Icon.check />}
                        </div>
                        {i < roadmapDocs.length - 1 && (
                          <div className="roadmap-connector" />
                        )}
                      </div>

                      <div className="roadmap-item-content">
                        <div className="roadmap-item-header">
                          <span
                            className={`roadmap-item-name ${isCompleted ? "done" : ""}`}
                          >
                            {doc.name}
                          </span>
                          <span
                            className={`badge ${
                              isPast
                                ? "badge-red"
                                : isUrgent
                                ? "badge-orange"
                                : "badge-teal"
                            }`}
                            style={{ fontSize: 10 }}
                          >
                            {isPast
                              ? "OVERDUE"
                              : `${doc.daysLeft}d left`}
                          </span>
                        </div>
                        <div className="roadmap-item-detail">
                          Needed for {doc.scholarshipCount} scholarship
                          {doc.scholarshipCount > 1 ? "s" : ""}
                          {" · "}
                          Earliest:{" "}
                          {doc.earliestDeadline.toLocaleDateString("en-IN", {
                            day: "numeric",
                            month: "short",
                          })}
                        </div>
                        {doc.reason && (
                          <div style={{ fontSize: 11, color: "var(--accent)", marginBottom: 4, fontStyle: "italic" }}>
                            Why: {doc.reason}
                          </div>
                        )}
                        <div className="roadmap-item-schols">
                          {doc.scholarshipNames.slice(0, 3).map((name) => (
                            <span key={name} className="roadmap-schol-tag">
                              {name.length > 30
                                ? name.slice(0, 28) + "…"
                                : name}
                            </span>
                          ))}
                          {doc.scholarshipNames.length > 3 && (
                            <span className="roadmap-schol-tag">
                              +{doc.scholarshipNames.length - 3} more
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </>
          )}
        </div>
      )}
    </div>
  );
}
