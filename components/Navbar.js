"use client";

import { memo, useCallback } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useAuth } from "./AuthProvider";
import { Icon } from "./Icons";

function Navbar() {
  const pathname = usePathname();
  const { user, logout } = useAuth();

  const handleLogout = useCallback(() => {
    logout();
    window.location.href = "/";
  }, [logout]);

  // Don't render navbar on auth page
  if (pathname === "/auth") return null;

  return (
    <nav className="navbar">
      <Link href="/" className="nav-logo">
        <Icon.grad /> Scholar<span>Spot</span>
      </Link>
      <div className="nav-links">
        <Link href="/" className={`nav-btn ${pathname === "/" ? "active" : ""}`}>
          Home
        </Link>
        <Link
          href="/scholarships"
          className={`nav-btn ${pathname === "/scholarships" ? "active" : ""}`}
        >
          Scholarships
        </Link>
        <Link
          href="/community"
          className={`nav-btn ${pathname === "/community" ? "active" : ""}`}
        >
          <Icon.community /> Community
        </Link>
        {user && (
          <>
            {user.role === "student" && (
              <Link
                href="/profile"
                className={`nav-btn ${pathname === "/profile" ? "active" : ""}`}
              >
                My Profile
                {user.saved && user.saved.length > 0 && (
                  <span className="nav-badge">{user.saved.length}</span>
                )}
              </Link>
            )}
            {user.role === "admin" && (
              <Link
                href="/admin"
                className={`nav-btn ${pathname === "/admin" ? "active" : ""}`}
              >
                Admin
              </Link>
            )}
            <button
              className="nav-btn"
              onClick={handleLogout}
            >
              <Icon.logout />
            </button>
          </>
        )}
        {!user && (
          <>
            <Link href="/auth?mode=login" className="nav-btn">
              Sign In
            </Link>
            <Link href="/auth?mode=register" className="btn btn-primary btn-sm">
              Register
            </Link>
          </>
        )}
      </div>
    </nav>
  );
}

export default memo(Navbar);
