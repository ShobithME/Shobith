import { useEffect, useState } from "react";

export type Theme = "dark" | "light";
export type ThemeWave = "to-dark" | "to-light" | null;

const WAVE_MS = 1500;

export function useTheme() {
  const [theme, setTheme] = useState<Theme>(() => {
    const stored = localStorage.getItem("shobith-theme");
    return stored === "light" ? "light" : "dark";
  });
  const [wave, setWave] = useState<ThemeWave>(null);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem("shobith-theme", theme);
  }, [theme]);

  useEffect(() => {
    if (!wave) {
      delete document.documentElement.dataset.themeWave;
      return;
    }
    document.documentElement.dataset.themeWave = wave;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const timeout = window.setTimeout(() => setWave(null), reduceMotion ? 0 : WAVE_MS);
    return () => window.clearTimeout(timeout);
  }, [wave]);

  return {
    theme,
    wave,
    toggle: () => {
      setTheme((current) => {
        const next = current === "dark" ? "light" : "dark";
        const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        setWave(reduceMotion ? null : next === "dark" ? "to-dark" : "to-light");
        return next;
      });
    },
  };
}
