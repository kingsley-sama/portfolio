"use client";

import { useEffect, useState } from "react";

type Theme = "light" | "dark";

const sun = (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    aria-hidden="true"
  >
    <circle cx="12" cy="12" r="4" />
    <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
  </svg>
);

const moon = (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    aria-hidden="true"
  >
    <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />
  </svg>
);

export default function ThemeToggle() {
  // null until mounted: the real theme is only known on the client, where the
  // inline script in the layout has already applied it to <html>.
  const [theme, setTheme] = useState<Theme | null>(null);

  useEffect(() => {
    setTheme(document.documentElement.dataset.theme === "light" ? "light" : "dark");
  }, []);

  const toggle = () => {
    const next: Theme =
      document.documentElement.dataset.theme === "light" ? "dark" : "light";
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem("theme", next);
    } catch {
      // Private mode or blocked storage: the theme still applies for this page.
    }
    setTheme(next);
  };

  const dark = theme === "dark";

  return (
    <button
      className="theme"
      id="theme"
      type="button"
      onClick={toggle}
      aria-label={
        theme === null
          ? "Switch colour theme"
          : dark
            ? "Switch to light mode"
            : "Switch to dark mode"
      }
    >
      {theme !== null && (
        <>
          {dark ? sun : moon}
          <span className="theme-label">{dark ? "Light mode" : "Dark mode"}</span>
        </>
      )}
    </button>
  );
}
