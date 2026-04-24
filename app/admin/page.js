"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Icon } from "@/components/Icons";
import Toast from "@/components/Toast";
import { useAuth } from "@/components/AuthProvider";
import { SCHOLARSHIPS, CATEGORIES, STATES, COURSES } from "@/lib/scholarships";

export default function AdminPage() {
  const router = useRouter();
  const { user, loading: authLoading } = useAuth();
  const [tab, setTab] = useState("scholarships");
  const [students, setStudents] = useState([]);
  const [showAddForm, setShowAddForm] = useState(false);
  const [newSchol, setNewSchol] = useState({
    name: "",
    provider: "",
    amount: "",
    deadline: "",
    category: "General",
    state: "All India",
    course: "Any",
    income: 0,
    cgpa: 0,
    description: "",
    link: "",
  });
  const [toast, setToast] = useState(null);
  const [scholarships] = useState(SCHOLARSHIPS);

  useEffect(() => {
    if (!authLoading && (!user || user.role !== "admin")) {
      router.push("/");
    }
  }, [authLoading, user, router]);

  useEffect(() => {
    // Fetch students
    fetch("/api/users")
      .then((r) => r.json())
      .then((data) => {
        if (data.users) {
          setStudents(data.users.filter((u) => u.role === "student"));
        }
      })
      .catch(() => {});
  }, []);

  if (authLoading || !user || user.role !== "admin") {
    return (
      <div className="section container" style={{ textAlign: "center", padding: "100px 24px" }}>
        <div style={{ fontSize: 16, color: "var(--text2)" }}>Loading...</div>
      </div>
    );
  }

  return (
    <div className="section container fade-in">
      {toast && <Toast message={toast} onClose={() => setToast(null)} />}

      <div className="flex justify-between items-center mb-6">
        <h2 className="display" style={{ fontSize: 26, fontWeight: 700 }}>
          Admin Dashboard
        </h2>
        <div className="flex gap-3">
          <div
            style={{
              background: "var(--surface)",
              border: "1px solid var(--border)",
              borderRadius: 8,
              padding: "8px 16px",
              fontSize: 13,
              color: "var(--text2)",
            }}
          >
            {scholarships.length} scholarships · {students.length} students
          </div>
        </div>
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
          gap: 12,
          marginBottom: 24,
        }}
      >
        {[
          ["Total Scholarships", scholarships.length, "var(--accent)"],
          ["Registered Students", students.length, "var(--accent2)"],
          [
            "Total Awards Value",
            `₹${(
              scholarships.reduce((s, x) => s + x.amount, 0) / 100000
            ).toFixed(1)}L`,
            "var(--warning)",
          ],
          [
            "Avg Award",
            `₹${Math.round(
              scholarships.reduce((s, x) => s + x.amount, 0) /
                scholarships.length
            ).toLocaleString()}`,
            "var(--success)",
          ],
        ].map(([l, v, c]) => (
          <div key={l} className="card card-sm">
            <div
              style={{
                fontSize: 12,
                color: "var(--text3)",
                textTransform: "uppercase",
                letterSpacing: "0.5px",
                marginBottom: 6,
              }}
            >
              {l}
            </div>
            <div
              style={{
                fontFamily: "Fraunces, serif",
                fontSize: 26,
                fontWeight: 700,
                color: c,
              }}
            >
              {v}
            </div>
          </div>
        ))}
      </div>

      <div className="tabs">
        {["scholarships", "students"].map((t) => (
          <button
            key={t}
            className={`tab ${tab === t ? "active" : ""}`}
            onClick={() => setTab(t)}
          >
            {t === "scholarships" ? "Manage Scholarships" : "Registered Students"}
          </button>
        ))}
      </div>

      {tab === "scholarships" && (
        <>
          <div className="flex justify-between items-center mb-4">
            <div style={{ fontSize: 14, color: "var(--text2)" }}>
              Showing {scholarships.length} scholarships
            </div>
          </div>

          <div style={{ overflowX: "auto" }}>
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Provider</th>
                  <th>Amount</th>
                  <th>Category</th>
                  <th>State</th>
                  <th>Deadline</th>
                </tr>
              </thead>
              <tbody>
                {scholarships.map((s) => (
                  <tr key={s.id}>
                    <td style={{ fontWeight: 500 }}>{s.name}</td>
                    <td style={{ color: "var(--text2)", fontSize: 13 }}>
                      {s.provider}
                    </td>
                    <td
                      style={{
                        color: "var(--accent2)",
                        fontFamily: "Fraunces, serif",
                        fontWeight: 700,
                      }}
                    >
                      ₹{s.amount.toLocaleString()}
                    </td>
                    <td>
                      <span className="badge badge-blue">{s.category}</span>
                    </td>
                    <td style={{ fontSize: 13 }}>{s.state}</td>
                    <td style={{ fontSize: 13, color: "var(--text2)" }}>
                      {s.deadline
                        ? new Date(s.deadline).toLocaleDateString("en-IN", {
                            day: "2-digit",
                            month: "short",
                          })
                        : "—"}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      )}

      {tab === "students" && (
        <div style={{ overflowX: "auto" }}>
          <table className="admin-table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Category</th>
                <th>State</th>
                <th>CGPA</th>
                <th>Saved</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {students.map((u) => (
                <tr key={u.id}>
                  <td style={{ fontWeight: 500 }}>{u.name}</td>
                  <td style={{ fontSize: 13, color: "var(--text2)" }}>
                    {u.email}
                  </td>
                  <td>
                    {u.profile?.category ? (
                      <span className="badge badge-blue">
                        {u.profile.category}
                      </span>
                    ) : (
                      <span
                        style={{ color: "var(--text3)", fontSize: 12 }}
                      >
                        —
                      </span>
                    )}
                  </td>
                  <td style={{ fontSize: 13 }}>
                    {u.profile?.state || "—"}
                  </td>
                  <td
                    style={{
                      fontFamily: "Fraunces, serif",
                      fontWeight: 700,
                      color: "var(--accent2)",
                    }}
                  >
                    {u.profile?.cgpa || "—"}
                  </td>
                  <td>
                    <span className="badge badge-orange">
                      {u.saved?.length || 0}
                    </span>
                  </td>
                  <td>
                    <span className="badge badge-green">
                      <Icon.check /> Active
                    </span>
                  </td>
                </tr>
              ))}
              {students.length === 0 && (
                <tr>
                  <td
                    colSpan={7}
                    style={{
                      textAlign: "center",
                      padding: 40,
                      color: "var(--text2)",
                    }}
                  >
                    No registered students yet.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
