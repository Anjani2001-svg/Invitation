"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";

/** The guest sees the supplied artwork only. The entire envelope is the control. */
export function EnvelopeOpening({ opening, onOpen, onFinish }: {
  opening: boolean;
  onOpen: () => void;
  onFinish: () => void;
}) {
  const buttonRef = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    buttonRef.current?.focus({ preventScroll: true });
  }, []);
  useEffect(() => {
    if (!opening) return;
    // A fallback also completes the transition if animations are disabled or interrupted.
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const timer = window.setTimeout(onFinish, reduced ? 0 : 920);
    return () => window.clearTimeout(timer);
  }, [opening, onFinish]);

  return (
    <div className="editorial-envelope" data-opening={opening} role="dialog" aria-modal="true" aria-label="Wedding invitation envelope">
      <button ref={buttonRef} type="button" className="editorial-envelope-trigger" aria-label="Open wedding invitation" aria-disabled={opening} onClick={() => { if (!opening) onOpen(); }} onAnimationEnd={(e) => { if (opening && e.target === e.currentTarget && e.animationName === "editorial-envelope-open") onFinish(); }}>
        <Image src="/envelope-olive.webp" alt="" fill priority unoptimized sizes="(max-width: 600px) 100vw, 60vh" className="editorial-envelope-image" draggable={false} />
      </button>
    </div>
  );
}
