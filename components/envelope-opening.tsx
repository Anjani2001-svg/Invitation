"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";

/** Closed artwork is untouched; opening animates individual paper layers, never the whole envelope. */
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
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const timer = window.setTimeout(onFinish, reduced ? 0 : 1600);
    return () => window.clearTimeout(timer);
  }, [opening, onFinish]);

  return (
    <div className="editorial-envelope" data-opening={opening} role="dialog" aria-modal="true" aria-label="Wedding invitation envelope" onAnimationEnd={(e) => { if (opening && e.target === e.currentTarget && e.animationName === "envelope-reveal") onFinish(); }}>
      <button ref={buttonRef} type="button" className="editorial-envelope-trigger" aria-label="Open wedding invitation" aria-disabled={opening} onClick={() => { if (!opening) onOpen(); }}>
        <span className="envelope-paper-scene" aria-hidden="true">
          <span className="envelope-lining" />
          <span className="envelope-pocket" />
          <span className="envelope-hinged-flap">
            <span className="envelope-flap-face"><span className="envelope-flap-art" /><span className="envelope-wax-seal" /></span>
            <span className="envelope-flap-back" />
          </span>
        </span>
        <Image src="/envelope-olive.webp" alt="" fill priority unoptimized sizes="(max-width: 600px) 100vw, 60vh" className="editorial-envelope-image" draggable={false} />
      </button>
    </div>
  );
}
