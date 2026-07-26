import { useEffect, useState, useCallback } from "react";

export type PanelId =
  | "today"
  | "notes"
  | "cheats"
  | "sql"
  | "python"
  | "excel"
  | "powerbi"
  | "stats"
  | "ml"
  | "interview"
  | "glossary";

const DEFAULT: PanelId = "today";

const isValid = (v: string): v is PanelId =>
  ["today","notes","cheats","sql","python","excel","powerbi","stats","ml","interview","glossary"].includes(v);

export function usePanel() {
  const [panel, setPanelState] = useState<PanelId>(() => {
    if (typeof window === "undefined") return DEFAULT;
    const h = window.location.hash.replace("#", "");
    return isValid(h) ? h : DEFAULT;
  });

  useEffect(() => {
    const onHash = () => {
      const h = window.location.hash.replace("#", "");
      setPanelState(isValid(h) ? h : DEFAULT);
    };
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  const setPanel = useCallback((id: PanelId) => {
    if (window.location.hash.replace("#", "") === id) return;
    window.location.hash = id;
  }, []);

  return { panel, setPanel };
}
