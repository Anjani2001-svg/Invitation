"use client";

import { useRef, type KeyboardEvent, type PointerEvent } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

/** Pointer and keyboard navigation without taking over vertical page scrolling. */
export function useSwipeNavigation(count: number, index: number, setIndex: (i: number) => void) {
  const start = useRef<{ x: number; y: number; id: number } | null>(null);
  const swiped = useRef(false);
  function go(delta: number) {
    setIndex((index + delta + count) % count);
  }
  function onPointerDown(e: PointerEvent<HTMLElement>) {
    if (!e.isPrimary || e.button !== 0 || count < 2) return;
    start.current = { x: e.clientX, y: e.clientY, id: e.pointerId };
    swiped.current = false;
  }
  function onPointerUp(e: PointerEvent<HTMLElement>) {
    const point = start.current;
    start.current = null;
    if (!point || point.id !== e.pointerId) return;
    const dx = e.clientX - point.x;
    const dy = e.clientY - point.y;
    if (Math.abs(dx) >= 42 && Math.abs(dx) > Math.abs(dy) * 1.3) {
      swiped.current = true;
      go(dx < 0 ? 1 : -1);
    }
  }
  function onKeyDown(e: KeyboardEvent<HTMLElement>) {
    if (count < 2 || e.altKey || e.ctrlKey || e.metaKey) return;
    if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
      e.preventDefault();
      go(e.key === "ArrowLeft" ? -1 : 1);
    } else if (e.key === "Home" || e.key === "End") {
      e.preventDefault();
      setIndex(e.key === "Home" ? 0 : count - 1);
    }
  }
  return {
    go, onKeyDown,
    swipeHandlers: { onPointerDown, onPointerUp, onPointerCancel: () => { start.current = null; swiped.current = false; }, onPointerLeave: () => { start.current = null; } },
    consumeSwipe: () => { const result = swiped.current; swiped.current = false; return result; },
  };
}

export function CarouselControls({ count, index, setIndex, label }: { count: number; index: number; setIndex: (i: number) => void; label: string }) {
  if (count < 2) return null;
  return (
    <div className="av-carousel-controls" role="group" aria-label={`${label} navigation`}>
      <button type="button" className="av-icon-button" aria-label={`Previous ${label}`} onClick={() => setIndex((index + count - 1) % count)}><ChevronLeft size={20} aria-hidden="true" /></button>
      <div className="av-carousel-dots">
        {Array.from({ length: count }, (_, i) => <button key={i} type="button" className="av-dot" aria-label={`Show ${label} ${i + 1} of ${count}`} aria-current={i === index ? "true" : undefined} onClick={() => setIndex(i)}><span /></button>)}
      </div>
      <button type="button" className="av-icon-button" aria-label={`Next ${label}`} onClick={() => setIndex((index + 1) % count)}><ChevronRight size={20} aria-hidden="true" /></button>
    </div>
  );
}
