"use client";

import { useEffect, useState, type CSSProperties } from "react";

// UPDATED: no animation library or per-frame JavaScript for falling feathers.
function makeFeathers(count: number) {
  return Array.from({ length: count }, (_, i) => {
    const rand = (min: number, max: number) => min + Math.random() * (max - min);
    const duration = rand(8, 15);
    return {
      id: i,
      style: {
        "--x": `${rand(1, 97)}%`,
        "--size": `${rand(15, 36)}px`,
        "--duration": `${duration}s`,
        "--delay": `${-rand(0, duration)}s`,
        "--drift": `${rand(-65, 65)}px`,
        "--rotation": `${rand(-50, 55)}deg`,
        "--sway-time": `${rand(2.4, 4.6)}s`,
        "--alpha": rand(0.28, 0.52),
      } as CSSProperties,
    };
  });
}

function featherCount() {
  if (typeof navigator === "undefined") return 20;
  const device = navigator as Navigator & {
    deviceMemory?: number;
    connection?: { saveData?: boolean };
  };
  return (device.deviceMemory !== undefined && device.deviceMemory <= 4)
    || (device.hardwareConcurrency > 0 && device.hardwareConcurrency <= 4)
    || device.connection?.saveData ? 8 : 20;
}

export function InvitationFeathers() {
  // This component is mounted only after a visitor opens the invitation.
  const [feathers] = useState(() => makeFeathers(featherCount()));
  const [paused, setPaused] = useState(() => typeof document !== "undefined" && document.hidden);
  useEffect(() => {
    const onVisibility = () => setPaused(document.hidden);
    document.addEventListener("visibilitychange", onVisibility);
    return () => document.removeEventListener("visibilitychange", onVisibility);
  }, []);

  return (
    <div className={`invitation-feathers${paused ? " is-paused" : ""}`} aria-hidden="true">
      {feathers.map(({ id, style }) => (
        <span key={id} className="invitation-feather" style={style}>
          <svg viewBox="0 0 38 64" fill="none" focusable="false" aria-hidden="true">
            <path d="M34 2C20 3 10 12 7 25l4-3-6 12 4-4C4 40 5 48 11 53c9-3 15-10 19-19l-5 3 8-10-5 3C35 20 37 10 34 2Z"
              fill="#fffdf8" stroke="#d6cabc" strokeWidth=".7" />
            <path d="M6 62C14 48 24 24 32 4" stroke="#bfae9e" strokeWidth=".9" strokeLinecap="round" />
            <path d="M14 47 7 35m13 0L10 21m15 4-9-13m11 10 7-8M22 33l12-9M17 43l13-8"
              stroke="#e0d6c9" strokeWidth=".7" strokeLinecap="round" />
          </svg>
        </span>
      ))}
    </div>
  );
}
