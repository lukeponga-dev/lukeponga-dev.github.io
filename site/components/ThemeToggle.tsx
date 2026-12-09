"use client";

import { useEffect, useState } from "react";

function SunIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" />
    </svg>
  );
}

function MoonIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M21 12.79A9 9 0 1 1 11.21 3a7 7 0 0 0 9.79 9.79z" />
    </svg>
  );
}

export default function ThemeToggle() {
  const [dark, setDark] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem("theme");
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    const isDark = stored ? stored === "dark" : prefersDark;
    setDark(isDark);
    document.documentElement.classList.toggle("dark", isDark);
    setMounted(true);
  }, []);

  const toggle = () => {
    const next = !dark;
    setDark(next);
    document.documentElement.classList.toggle("dark", next);
    localStorage.setItem("theme", next ? "dark" : "light");
  };

  return (
    <button
      type="button"
      role="switch"
      aria-checked={dark}
      aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
      onClick={toggle}
      className={[
        "relative inline-flex h-6 w-11 shrink-0 items-center rounded-full border",
        "transition-colors duration-300 ease-in-out",
        "focus:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2",
        "focus-visible:ring-offset-paper dark:focus-visible:ring-offset-ink",
        dark
          ? "border-slate/40 bg-slate/30"
          : "border-slate/30 bg-slate/20",
        mounted ? "opacity-100" : "opacity-0",
      ].join(" ")}
    >
      {/* Track icons (shown on the empty side of the track) */}
      <MoonIcon
        className={[
          "absolute right-1.5 h-3 w-3 text-slate transition-opacity duration-300",
          dark ? "opacity-0" : "opacity-70",
        ].join(" ")}
      />
      <SunIcon
        className={[
          "absolute left-1.5 h-3 w-3 text-slate transition-opacity duration-300",
          dark ? "opacity-70" : "opacity-0",
        ].join(" ")}
      />

      {/* Sliding knob */}
      <span
        className={[
          "pointer-events-none relative z-10 flex h-5 w-5 items-center justify-center rounded-full shadow-md",
          "transition-transform duration-300 ease-in-out",
          dark
            ? "translate-x-[22px] bg-ink text-paper"
            : "translate-x-0.5 bg-paper text-accent",
        ].join(" ")}
      >
        {dark ? (
          <MoonIcon className="h-3 w-3" />
        ) : (
          <SunIcon className="h-3 w-3" />
        )}
      </span>
    </button>
  );
}
