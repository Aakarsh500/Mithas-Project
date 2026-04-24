import { Suspense } from "react";
import { DM_Sans, Fraunces } from "next/font/google";
import "./globals.css";
import ClientLayout from "./client-layout";

// Self-hosted, non-render-blocking font loading via next/font
const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-body",
  display: "swap",
});

const fraunces = Fraunces({
  subsets: ["latin"],
  weight: ["300", "700", "900"],
  variable: "--font-display",
  display: "swap",
});

export const metadata = {
  title: "ScholarSpot — India's Scholarship Discovery Platform",
  description:
    "ScholarSpot aggregates 1000+ scholarships and matches you with opportunities you actually qualify for. Stop searching. Start winning.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${dmSans.variable} ${fraunces.variable}`}>
      <body>
        <Suspense>
          <ClientLayout>{children}</ClientLayout>
        </Suspense>
      </body>
    </html>
  );
}
