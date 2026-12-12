"use client";
import { useEffect, useState } from "react";

export const fmtClock = (s: number) => {
  const h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60), sec = s % 60;
  return [h, m, sec].map((n) => String(n).padStart(2, "0")).join(":");
};

/** Countdown in seconds. `speed` lets demos run faster than real time. */
export function useCountdown(total: number, speed = 1) {
  const [left, setLeft] = useState(total);
  const [running, setRunning] = useState(false);
  useEffect(() => {
    if (!running) return;
    const id = setInterval(() => setLeft((l) => Math.max(0, l - speed)), 1000);
    return () => clearInterval(id);
  }, [running, speed]);
  const status = left === 0 ? "over" : left <= 600 ? "last10" : left <= 1800 ? "last30" : running ? "live" : "ready";
  return { left, setLeft, running, setRunning, status } as const;
}
