"use client";

import dynamic from "next/dynamic";
import { AuthProvider } from "@/components/AuthProvider";
import Navbar from "@/components/Navbar";

// Lazy-load ChatBot — it's a floating widget that doesn't affect initial page content
const ChatBot = dynamic(() => import("@/components/ChatBot"), { ssr: false });

export default function ClientLayout({ children }) {
  return (
    <AuthProvider>
      <div className="app">
        <Navbar />
        {children}
        <ChatBot />
      </div>
    </AuthProvider>
  );
}
