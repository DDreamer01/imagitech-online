"use client";

import React, { useEffect, useState } from "react";

export default function ThemeToggle() {
  const [isLight, setIsLight] = useState(false);

  useEffect(() => {
    const syncTheme = () => {
      setIsLight(document.documentElement.classList.contains("light"));
    };
    syncTheme();

    const mediaQuery = window.matchMedia("(prefers-color-scheme: light)");
    const handleSystemChange = (e: MediaQueryListEvent) => {
      try {
        if (localStorage.getItem("theme")) return;
      } catch {
        // Ignore storage failures in restricted contexts
      }
      document.documentElement.classList.toggle("light", e.matches);
      setIsLight(e.matches);
    };

    mediaQuery.addEventListener("change", handleSystemChange);
    return () => mediaQuery.removeEventListener("change", handleSystemChange);
  }, []);

  const toggleTheme = () => {
    const root = document.documentElement;
    const nextIsLight = !root.classList.contains("light");
    root.classList.toggle("light", nextIsLight);
    try {
      localStorage.setItem("theme", nextIsLight ? "light" : "dark");
    } catch {
      // Ignore storage failures in restricted contexts
    }
    setIsLight(nextIsLight);
  };

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={isLight ? "Switch to dark mode" : "Switch to light mode"}
      title={isLight ? "Switch to dark mode" : "Switch to light mode"}
      className="inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-mono border border-slate-800 bg-slate-950 text-slate-400 hover:text-sky-400 hover:border-sky-400/60 light:bg-slate-900 brutal-btn transition-colors cursor-pointer"
    >
      {/* Sun icon shown in dark mode (switch to light) */}
      <svg
        className="w-3.5 h-3.5 light:hidden"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="square"
        strokeLinejoin="miter"
        aria-hidden="true"
      >
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" />
      </svg>
      {/* Moon icon shown in light mode (switch to dark) */}
      <svg
        className="w-3.5 h-3.5 hidden light:block"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="square"
        strokeLinejoin="miter"
        aria-hidden="true"
      >
        <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
      </svg>
      <span className="hidden sm:inline light:hidden">light</span>
      <span className="hidden light:sm:inline">dark</span>
    </button>
  );
}
