"use client";

import { useEffect, useState } from "react";
import { wedding } from "@/config/wedding";
import { SaveTheDateScroll } from "@/components/save-the-date-scroll";
import { WeddingCalendarActions } from "@/components/wedding-calendar-actions";

function remaining(target: number, now: number) {
  const totalMinutes = Math.max(0, Math.ceil((target - now) / 60000));
  return { days: Math.floor(totalMinutes / 1440), hours: Math.floor((totalMinutes % 1440) / 60), minutes: totalMinutes % 60 };
}
type Remaining = ReturnType<typeof remaining>;

export function Countdown() {
  const [timeLeft, setTimeLeft] = useState<Remaining | null>(null);
  const target = Date.parse(wedding.date.iso);
  useEffect(() => {
    if (Number.isNaN(target)) return;
    const update = () => setTimeLeft(remaining(target, Date.now()));
    update();
    const id = window.setInterval(update, 1000);
    return () => window.clearInterval(id);
  }, [target]);
  const isPast = timeLeft && Object.values(timeLeft).every((value) => value === 0);
  return (
    <section id="countdown" className="refined-section refined-countdown">
      <div className="refined-countdown-grid">
        <SaveTheDateScroll />
        <div className="refined-countdown-copy">
          <p className="kicker text-gold-deep">Until our Nuptial Mass</p>
          <h2 className="display-serif">The day we say “I do”</h2>
          {Number.isNaN(target) ? <p className="mt-4 text-sm text-muted">Our special day is on its way.</p> : isPast ? <p className="display-serif mt-5 text-3xl text-sage-dark">Our forever has begun</p> : (
            <div className="refined-timer" role="timer" aria-label="Time until the wedding">
              {(["days", "hours", "minutes"] as const).map((unit) => <div key={unit}><strong className="display-serif tabular-nums">{timeLeft ? String(timeLeft[unit]).padStart(2, "0") : "--"}</strong><span>{unit}</span></div>)}
            </div>
          )}
          <WeddingCalendarActions />
        </div>
      </div>
    </section>
  );
}
