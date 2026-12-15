"use client";

import { useId, useRef, useState, type PointerEvent } from "react";
import { wedding } from "@/config/wedding";
import { SacredSeal, TinyCross } from "@/components/ornaments";
import { WeddingCalendarActions } from "@/components/wedding-calendar-actions";

export function SaveTheDateScroll() {
  const id = useId();
  const [open, setOpen] = useState(false);
  const [pull, setPull] = useState(0);
  const pointer = useRef<{ y: number; id: number } | null>(null);
  function start(e: PointerEvent<HTMLButtonElement>) {
    if (open || !e.isPrimary || e.button !== 0) return;
    pointer.current = { y: e.clientY, id: e.pointerId };
    e.currentTarget.setPointerCapture(e.pointerId);
  }
  function move(e: PointerEvent<HTMLButtonElement>) {
    if (pointer.current?.id !== e.pointerId) return;
    setPull(Math.max(0, Math.min(50, e.clientY - pointer.current.y)));
  }
  function end(e: PointerEvent<HTMLButtonElement>) {
    if (pointer.current?.id !== e.pointerId) return;
    const dragged = e.clientY - pointer.current.y;
    pointer.current = null;
    setPull(0);
    if (dragged >= 30) setOpen(true);
  }
  return (
    <div className="av-save-date mx-auto mt-10 max-w-lg">
      <div className="av-scroll-rod" aria-hidden="true"><span /><i /><span /></div>
      <div className={`av-scroll-paper${open ? " av-scroll-open" : ""}`}>
        <div className="av-scroll-heading">
          <TinyCross className="mx-auto h-6 w-6 text-gold-deep" />
          <p className="kicker mt-3 text-gold-deep">A date to remember</p>
          <p className="display-serif av-scroll-title">Save the Date</p>
        </div>
        <div className="av-scroll-reveal" id={id} aria-hidden={!open} inert={!open}>
          <div className="av-scroll-overflow">
            <div className="av-scroll-inside">
              <SacredSeal className="mx-auto h-19 w-19" />
              <p className="display-serif av-scroll-date">{wedding.date.short}</p>
              <p className="av-scroll-date-long">{wedding.date.display}</p>
              <p className="av-scroll-event">Holy Matrimony · {wedding.ceremony.time}<br /><span>Sri Lanka time · {wedding.ceremony.venue}</span></p>
              <WeddingCalendarActions />
            </div>
          </div>
        </div>
      </div>
      <div className="av-scroll-rod av-scroll-rod-bottom" aria-hidden="true"><span /><i /><span /></div>
      <button type="button" className={`av-tassel-trigger${open ? " is-revealed" : ""}`} aria-expanded={open} aria-disabled={open} aria-controls={id} onPointerDown={start} onPointerMove={move} onPointerUp={end} onPointerCancel={() => { pointer.current = null; setPull(0); }} onLostPointerCapture={() => { pointer.current = null; setPull(0); }} onClick={() => { if (!open) setOpen(true); }}>
        <span className="av-tassel" aria-hidden="true" style={{ transform: `translateY(${pull}px)` }}>
          <svg viewBox="0 0 64 108" width="48" height="81" fill="none"><path d="M32 0v24c0 6-9 9-9 16s4 10 9 10 9-3 9-10-9-10-9-16" stroke="#a58a55" strokeWidth="2.5"/><ellipse cx="32" cy="54" rx="10" ry="8" fill="#b79a60" stroke="#8a7045"/><path d="M25 61h14l13 36H12Z" fill="#d7bd84" stroke="#a58a55" strokeWidth="1.2"/><path d="M26 62 19 95m10-33-4 33m7-33v34m3-34 4 33m-1-33 8 33" stroke="#a58a55" strokeWidth="1"/><path d="M13 98h38" stroke="#8a7045" strokeWidth="2"/></svg>
        </span>
        <span className="av-tassel-label">{open ? "Your date is revealed" : "Pull the tassel or tap to reveal"}</span>
      </button>
    </div>
  );
}
