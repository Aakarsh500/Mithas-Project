"use client";

import { createContext, useContext, useState, useEffect } from "react";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Restore user from localStorage on mount
    const stored = localStorage.getItem("scholarspot_user");
    if (stored) {
      try {
        const parsed = JSON.parse(stored);
        // Verify the user is still valid by calling /api/auth/me
        fetch("/api/auth/me", {
          headers: { "x-user-id": String(parsed.id) },
        })
          .then((res) => res.json())
          .then((data) => {
            if (data.user) {
              setUser(data.user);
              localStorage.setItem("scholarspot_user", JSON.stringify(data.user));
            } else {
              localStorage.removeItem("scholarspot_user");
            }
          })
          .catch(() => {
            // Use cached data if API fails
            setUser(parsed);
          })
          .finally(() => setLoading(false));
      } catch {
        localStorage.removeItem("scholarspot_user");
        setLoading(false);
      }
    } else {
      setLoading(false);
    }
  }, []);

  const login = async (email, password) => {
    const res = await fetch("/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });
    const data = await res.json();
    if (data.error) return { error: data.error };
    setUser(data.user);
    localStorage.setItem("scholarspot_user", JSON.stringify(data.user));
    return { user: data.user };
  };

  const register = async (name, email, password) => {
    const res = await fetch("/api/auth/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, password }),
    });
    const data = await res.json();
    if (data.error) return { error: data.error };
    setUser(data.user);
    localStorage.setItem("scholarspot_user", JSON.stringify(data.user));
    return { user: data.user };
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("scholarspot_user");
  };

  const refreshUser = async () => {
    if (!user) return;
    try {
      const res = await fetch("/api/auth/me", {
        headers: { "x-user-id": String(user.id) },
      });
      const data = await res.json();
      if (data.user) {
        setUser(data.user);
        localStorage.setItem("scholarspot_user", JSON.stringify(data.user));
      }
    } catch {
      // ignore
    }
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout, refreshUser, setUser }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used within an AuthProvider");
  return context;
}
