import { useEffect, useState } from "react";

const KEY = "learndata-streak";

interface StreakState { count: number; last: string }

function today() { return new Date().toISOString().slice(0, 10); }
function yesterday() {
  const d = new Date(); d.setDate(d.getDate() - 1);
  return d.toISOString().slice(0, 10);
}

export function useStreak(): number {
  const [count, setCount] = useState(0);
  useEffect(() => {
    try {
      const raw = localStorage.getItem(KEY);
      const state: StreakState = raw ? JSON.parse(raw) : { count: 0, last: "" };
      const t = today();
      if (state.last === t) { setCount(state.count); return; }
      const next: StreakState = {
        count: state.last === yesterday() ? state.count + 1 : 1,
        last: t,
      };
      localStorage.setItem(KEY, JSON.stringify(next));
      setCount(next.count);
    } catch {
      setCount(1);
    }
  }, []);
  return count;
}
