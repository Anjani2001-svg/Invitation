import type { CSSProperties } from "react";

// Fixed, hand-placed paths: no random positions, particle library, or render loop.
// Each petal drifts once and finishes within 4.8 seconds of opening.
const petals = [
  { x: "3%",  y: "-2%", size: 19, drift:  13, turn: -65, delay: 0.08, duration: 4.4 },
  { x: "96%", y: "6%",  size: 16, drift: -18, turn:  80, delay: 0.38, duration: 4.2 },
  { x: "6%",  y: "31%", size: 14, drift: -11, turn:  45, delay: 0.72, duration: 3.9 },
  { x: "92%", y: "38%", size: 20, drift:  20, turn: -75, delay: 0.54, duration: 4.1 },
  { x: "9%",  y: "12%", size: 16, drift: -24, turn: -48, delay: 0.42, duration: 4.3 },
  { x: "89%", y: "-3%", size: 18, drift:  16, turn:  65, delay: 0.95, duration: 3.8 },
  { x: "4%",  y: "54%", size: 13, drift:  17, turn:  40, delay: 0.19, duration: 4.2 },
  { x: "97%", y: "57%", size: 15, drift: -14, turn: -55, delay: 0.78, duration: 4.0 },
] as const;

export function InvitationPetals() {
  return (
    <div className="invitation-petals" aria-hidden="true">
      {petals.map((petal, i) => (
        <span key={i} className="invitation-petal" style={{
          "--petal-x": petal.x,
          "--petal-y": petal.y,
          "--petal-size": `${petal.size}px`,
          "--petal-drift": `${petal.drift}px`,
          "--petal-turn": `${petal.turn}deg`,
          "--petal-delay": `${petal.delay}s`,
          "--petal-duration": `${petal.duration}s`,
        } as CSSProperties}>
          <svg viewBox="0 0 30 38" fill="none" aria-hidden="true" focusable="false">
            <path d="M16 36C9 30 0 21 2.8 11.3C5 3 14.5 1 21.4 4.8C31 10 27.2 23.9 16 36Z" fill="#fffdf5" stroke="#c8c3a8" strokeWidth=".65" />
            <path d="M16 35.5C21.5 24 25 14.4 19 4C22 14.2 19.3 27 16 35.5Z" fill="#e6dfcd" opacity=".75" />
            <path d="M16 35C16.4 23.6 9.2 14.7 6 11" stroke="#d8d0bb" strokeWidth=".6" strokeLinecap="round" />
          </svg>
        </span>
      ))}
    </div>
  );
}
