import { createContext, useContext, useEffect, useState, useMemo } from "react";
import config from "../config/config.js";

const ThemeContext = createContext(null);

/**
 * ThemeProvider
 * - Tracks light/dark mode (persisted to localStorage, defaults to dark).
 * - Injects the active theme's colors from config.js into CSS variables
 *   so every component (Tailwind utility or raw CSS) stays in sync.
 */
export function ThemeProvider({ children }) {
  const [mode, setMode] = useState(() => {
    if (typeof window === "undefined") return "dark";
    const saved = window.localStorage.getItem("birthday-theme-mode");
    if (saved === "light" || saved === "dark") return saved;
    return "dark"; // birthday sites feel more magical dark-first
  });

  useEffect(() => {
    const root = document.documentElement;
    const palette = mode === "dark" ? config.theme.dark : config.theme.light;

    root.classList.toggle("dark", mode === "dark");
    root.classList.toggle("light", mode === "light");

    root.style.setProperty("--color-primary", palette.primary);
    root.style.setProperty("--color-primary-light", palette.primaryLight);
    root.style.setProperty("--color-primary-dark", palette.primaryDark);
    root.style.setProperty("--color-secondary", palette.secondary);
    root.style.setProperty("--color-secondary-light", palette.secondaryLight);
    root.style.setProperty("--color-accent", palette.accent);
    root.style.setProperty("--color-accent-light", palette.accentLight);
    root.style.setProperty("--color-surface", palette.surface);
    root.style.setProperty("--color-surface-dark", palette.surfaceDark);
    root.style.setProperty("--font-display", config.theme.fontDisplay);
    root.style.setProperty("--font-body", config.theme.fontBody);

    window.localStorage.setItem("birthday-theme-mode", mode);
  }, [mode]);

  const value = useMemo(
    () => ({
      mode,
      isDark: mode === "dark",
      toggle: () => setMode((m) => (m === "dark" ? "light" : "dark")),
      setMode,
    }),
    [mode]
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error("useTheme must be used within a ThemeProvider");
  return ctx;
}
