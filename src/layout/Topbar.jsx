import { AdminAvatar } from "../components/common/index.js";
import { useEffect, useState } from "react";

export default function Topbar({ currentLabel, user }) {
  const [dark, setDark] = useState(() => document.documentElement.dataset.theme === "dark");

  useEffect(() => {
    const media = window.matchMedia("(prefers-color-scheme: dark)");
    const syncSystemTheme = () => {
      if (localStorage.getItem("datenexa-admin-theme") === "system") {
        const next = media.matches ? "dark" : "light";
        document.documentElement.dataset.theme = next;
        setDark(next === "dark");
      }
    };
    media.addEventListener?.("change", syncSystemTheme);
    return () => media.removeEventListener?.("change", syncSystemTheme);
  }, []);

  const toggleTheme = () => {
    const next = dark ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    localStorage.setItem("datenexa-admin-theme", next);
    setDark(next === "dark");
  };

  return (
    <header className="topbar">
      <div>
        <span className="breadcrumb">DateNexa /</span> <strong>{currentLabel}</strong>
      </div>
      <div className="topbar-right">
        <button className="theme-toggle" type="button" onClick={toggleTheme} aria-pressed={dark} aria-label={dark ? "Switch to light mode" : "Switch to dark mode"} title={dark ? "Light mode" : "Dark mode"}>
          {dark ? <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42"/></svg> : <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.8 13A8.5 8.5 0 0 1 11 3.2 8.7 8.7 0 1 0 20.8 13Z"/></svg>}
        </button>
        <span className="live-dot" /> Live admin session <AdminAvatar user={user} small />
      </div>
    </header>
  );
}
