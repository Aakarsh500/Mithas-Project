"use client";

import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { useAuth } from "@/components/AuthProvider";

export default function AuthPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const initialMode = searchParams.get("mode") === "register" ? "register" : "login";
  const [mode, setMode] = useState(initialMode);
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirmPass: "",
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const { login, register } = useAuth();

  const submit = async () => {
    setError("");
    setLoading(true);

    try {
      if (mode === "login") {
        if (!form.email || !form.password) {
          setError("Email and password are required.");
          setLoading(false);
          return;
        }
        const result = await login(form.email, form.password);
        if (result.error) {
          setError(result.error);
          setLoading(false);
          return;
        }
        router.push(result.user.role === "admin" ? "/admin" : "/profile");
      } else {
        if (!form.name || !form.email || !form.password) {
          setError("All fields are required.");
          setLoading(false);
          return;
        }
        if (form.password !== form.confirmPass) {
          setError("Passwords do not match.");
          setLoading(false);
          return;
        }
        const result = await register(form.name, form.email, form.password);
        if (result.error) {
          setError(result.error);
          setLoading(false);
          return;
        }
        router.push("/profile");
      }
    } catch {
      setError("Something went wrong. Please try again.");
      setLoading(false);
    }
  };

  return (
    <div className="auth-wrap">
      <div className="auth-card">
        <div className="auth-logo">
          <h1>
            Scholar<span>Spot</span>
          </h1>
          <p>
            {mode === "login"
              ? "Welcome back! Sign in to continue."
              : "Create your account to get started."}
          </p>
        </div>

        {error && (
          <div
            style={{
              background: "rgba(239,68,68,0.1)",
              border: "1px solid rgba(239,68,68,0.3)",
              color: "var(--danger)",
              padding: "10px 14px",
              borderRadius: 8,
              fontSize: 13,
              marginBottom: 16,
            }}
          >
            {error}
          </div>
        )}

        {mode === "register" && (
          <div className="form-group">
            <label className="form-label">Full Name</label>
            <input
              className="form-input"
              placeholder="Your full name"
              value={form.name}
              onChange={(e) =>
                setForm((f) => ({ ...f, name: e.target.value }))
              }
            />
          </div>
        )}
        <div className="form-group">
          <label className="form-label">Email Address</label>
          <input
            className="form-input"
            type="email"
            placeholder="you@example.com"
            value={form.email}
            onChange={(e) =>
              setForm((f) => ({ ...f, email: e.target.value }))
            }
          />
        </div>
        <div className="form-group">
          <label className="form-label">Password</label>
          <input
            className="form-input"
            type="password"
            placeholder="••••••••"
            value={form.password}
            onChange={(e) =>
              setForm((f) => ({ ...f, password: e.target.value }))
            }
          />
        </div>
        {mode === "register" && (
          <div className="form-group">
            <label className="form-label">Confirm Password</label>
            <input
              className="form-input"
              type="password"
              placeholder="••••••••"
              value={form.confirmPass}
              onChange={(e) =>
                setForm((f) => ({ ...f, confirmPass: e.target.value }))
              }
            />
          </div>
        )}

        <button
          className="btn btn-primary w-full"
          style={{ justifyContent: "center", marginBottom: 16 }}
          onClick={submit}
          disabled={loading}
        >
          {loading
            ? "Please wait..."
            : mode === "login"
            ? "Sign In"
            : "Create Account"}
        </button>
        <p
          style={{
            textAlign: "center",
            fontSize: 13,
            color: "var(--text2)",
          }}
        >
          {mode === "login"
            ? "Don't have an account? "
            : "Already have an account? "}
          <button
            onClick={() => setMode((m) => (m === "login" ? "register" : "login"))}
            style={{
              background: "none",
              border: "none",
              color: "var(--accent)",
              cursor: "pointer",
              fontFamily: "DM Sans, sans-serif",
              fontSize: 13,
            }}
          >
            {mode === "login" ? "Register" : "Sign In"}
          </button>
        </p>
      </div>
    </div>
  );
}
