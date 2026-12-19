import type { CSSProperties } from "react";

// Sparse, hand-positioned petals drift continuously along the page edges.
// CSS-only movement: no random spawning, render loops or particle dependencies.
const petals = [
  { x: "3%",  size: 19, drift:  13, turn: -65, delay: -1.2, duration: 15.6 },
  { x: "96%", size: 16, drift: -18, turn:  80, delay: -8.3, duration: 17.2 },
  { x: "7%",  size: 14, drift: -11, turn:  45, delay: -11.7, duration: 16.4 },
  { x: "92%", size: 20, drift:  20, turn: -75, delay: -3.1, duration: 18.1 },
  { x: "12%", size: 16, drift: -24, turn: -48, delay: -9.0, duration: 19.3 },
  { x: "87%", size: 18, drift:  16, turn:  65, delay: -14.2, duration: 18.7 },
  { x: "4%",  size: 13, drift:  17, turn:  40, delay: -6.4, duration: 20.2 },
  { x: "97%", size: 15, drift: -14, turn: -55, delay: -12.6, duration: 21.0 },
] as const;

export function InvitationPetals({ paused = false }: { paused?: boolean }) {
  return (
    <div className="invitation-petals" data-paused={paused} aria-hidden="true">
      {petals.map((petal, i) => (
        <span key={i} className="invitation-petal" style={{
          "--petal-x": petal.x,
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
