"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { wedding } from "@/config/wedding";
import { Reveal } from "@/components/reveal";
import { SaveTheDateScroll } from "@/components/save-the-date-scroll";

function remaining(target: number, now: number) {
  const totalSeconds = Math.max(0, Math.floor((target - now) / 1000));
  return {
    days: Math.floor(totalSeconds / 86400),
    hours: Math.floor((totalSeconds % 86400) / 3600),
    minutes: Math.floor((totalSeconds % 3600) / 60),
    seconds: totalSeconds % 60,
  };
}

type Remaining = ReturnType<typeof remaining>;

export function Countdown() {
  const [timeLeft, setTimeLeft] = useState<Remaining | null>(null);
  const target = Date.parse(wedding.date.iso);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (Number.isNaN(target)) return;
    const update = () => setTimeLeft(remaining(target, Date.now()));
    update();
    const id = window.setInterval(update, 1000);
    return () => window.clearInterval(id);
  }, [target]);

  const isPast = timeLeft && Object.values(timeLeft).every((value) => value === 0);

  return (
    <section id="countdown" className="countdown-wash relative overflow-hidden px-6 py-20 sm:py-26">
      <Reveal className="relative mx-auto max-w-4xl text-center">
        <p className="kicker text-gold-deep">Until our Nuptial Mass</p>
        <h2 className="display-serif mt-5 text-5xl tracking-tight text-charcoal sm:text-6xl">The day we say “I do”</h2>
        <SaveTheDateScroll />
        {Number.isNaN(target) ? (
          <p className="mt-8 text-sm text-sage-dark">Our special day is on its way.</p>
        ) : isPast ? (
          <p className="display-serif mt-9 text-4xl text-sage-dark">Our forever has begun</p>
        ) : (
          <div className="mx-auto mt-11 grid max-w-[650px] grid-cols-4 gap-2 sm:gap-4" role="timer" aria-label="Time until the wedding">
            {(["days", "hours", "minutes", "seconds"] as const).map((unit) => (
              <div key={unit} className="flex min-w-0 flex-col items-center border-y border-line px-1 py-5 sm:px-4 sm:py-6">
                <motion.span
                  key={timeLeft?.[unit] ?? "pending"}
                  initial={reducedMotion ? false : { opacity: 0.66, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: reducedMotion ? 0 : 0.28 }}
                  className="display-serif text-[clamp(1.9rem,6vw,3.5rem)] leading-none tabular-nums text-sage-dark sm:text-6xl"
                >
                  {String(timeLeft?.[unit] ?? 0).padStart(2, "0")}
                </motion.span>
                <span className="mt-3 text-[9px] font-semibold uppercase tracking-[.13em] text-muted sm:tracking-[.2em] sm:text-xs">{unit}</span>
              </div>
            ))}
          </div>
        )}
      </Reveal>
    </section>
  );
}
