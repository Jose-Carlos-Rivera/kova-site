"use client";

import { useState, useEffect } from "react";
import { Sun, Moon } from "lucide-react";

export default function ThemeToggle() {
  const [isLight, setIsLight] = useState(false);

  useEffect(() => {
    // Check initial theme
    setIsLight(document.documentElement.classList.contains("light"));
  }, []);

  const toggle = () => {
    const next = !isLight;
    setIsLight(next);
    document.documentElement.classList.toggle("light", next);
    // Persist preference
    try {
      localStorage.setItem("kova-theme", next ? "light" : "dark");
    } catch {}
  };

  // Restore on mount
  useEffect(() => {
    try {
      const saved = localStorage.getItem("kova-theme");
      if (saved === "light") {
        document.documentElement.classList.add("light");
        setIsLight(true);
      }
    } catch {}
  }, []);

  return (
    <button
      onClick={toggle}
      className="w-8 h-8 rounded-full flex items-center justify-center border border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:border-[var(--border-default)] transition-colors cursor-pointer"
      title={isLight ? "Cambiar a modo oscuro" : "Cambiar a modo claro"}
      aria-label="Toggle theme"
    >
      {isLight ? <Moon size={14} /> : <Sun size={14} />}
    </button>
  );
}
