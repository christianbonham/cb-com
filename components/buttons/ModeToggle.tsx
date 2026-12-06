"use client";
import { useEffect, useState } from "react";
import css from "./Button.module.css";
import MoonSvg from "./MoonSvg";
import SunSvg from "./SunSvg";

type Mode = "light" | "dark";

export default function ModeToggle() {
  const [mode, setMode] = useState<Mode>();

  // darkmode.js has already put the mode class on <html> before paint.
  useEffect(() => {
    const dark = document.documentElement.classList.contains("mode-dark");
    setMode(dark ? "dark" : "light");
  }, []);

  const toggle = () => {
    const next: Mode = mode === "light" ? "dark" : "light";
    const root = document.documentElement;
    root.classList.remove("mode-light", "mode-dark");
    root.classList.add(`mode-${next}`);
    window.localStorage.setItem("theme-mode", next);
    setMode(next);
  };

  return (
    <button
      type="button"
      className={css.button}
      title="Toggle light and dark"
      aria-label="Toggle light and dark"
      onClick={toggle}
    >
      {mode === "light" ? <MoonSvg /> : <SunSvg />}
    </button>
  );
}
