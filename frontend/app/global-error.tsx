"use client";

import React, { useEffect } from "react";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("Global system error:", error);
  }, [error]);

  return (
    <html lang="en">
      <body style={{ background: "#FAF8FF", color: "#17143F", fontFamily: "var(--font-inter), 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif", margin: 0, padding: 0 }}>
        <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", textAlign: "center", padding: "1.5rem" }}>
          <div style={{ maxWidth: "480px", width: "100%", margin: "auto", display: "flex", flexDirection: "column", gap: "1.5rem", alignItems: "center", background: "#FFFFFF", border: "1px solid #E8DFF0", padding: "2.5rem 2rem", borderRadius: "24px", boxShadow: "0 12px 32px rgba(23, 20, 63, 0.06)" }}>
            <div style={{ width: "56px", height: "56px", borderRadius: "16px", background: "#E8DFF0", border: "1px solid #E8DFF0", display: "flex", alignItems: "center", justifyContent: "center", color: "#5F4A8B" }}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 9v4" />
                <path d="M12 17h.01" />
                <path d="M3.6 15h16.8a2 2 0 0 0 1.73-3L13.73 4a2 2 0 0 0-3.46 0L1.87 12a2 2 0 0 0 1.73 3z" />
              </svg>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
              <h1 style={{ fontFamily: "var(--font-manrope), 'Manrope', sans-serif", fontSize: "1.5rem", fontWeight: 700, letterSpacing: "-0.02em", color: "#17143F", margin: 0 }}>
                Something Went Wrong
              </h1>
              <p style={{ fontSize: "0.875rem", color: "#51607A", lineHeight: 1.6, margin: 0 }}>
                We encountered a temporary interruption while loading your session. Your profile and saved resumes remain safely preserved.
              </p>
            </div>

            {error.digest && (
              <div style={{ background: "#FAF8FF", border: "1px solid #E8DFF0", padding: "0.5rem 0.75rem", borderRadius: "10px", fontSize: "0.75rem", fontFamily: "var(--font-geist-mono), 'Geist Mono', monospace", fontWeight: 400, color: "#51607A", width: "100%", boxSizing: "border-box", wordBreak: "break-all" }}>
                Reference ID: {error.digest}
              </div>
            )}

            <div style={{ display: "flex", gap: "0.75rem", width: "100%", justifyContent: "center", flexWrap: "wrap" }}>
              <button
                type="button"
                onClick={() => reset()}
                style={{ padding: "0.75rem 1.5rem", borderRadius: "9999px", background: "#5F4A8B", color: "#FFFFFF", border: "none", fontSize: "0.875rem", fontWeight: 600, cursor: "pointer" }}
              >
                Reload Workspace
              </button>

              <button
                type="button"
                onClick={() => { window.location.href = "/"; }}
                style={{ padding: "0.75rem 1.5rem", borderRadius: "9999px", background: "#FFFFFF", color: "#17143F", border: "1px solid #E8DFF0", fontSize: "0.875rem", fontWeight: 600, cursor: "pointer" }}
              >
                Return to Home
              </button>
            </div>

            <div style={{ fontSize: "0.75rem", color: "#51607A" }}>
              All candidate profiles and saved assets remain encrypted and secure.
            </div>
          </div>
        </div>
      </body>
    </html>
  );
}
