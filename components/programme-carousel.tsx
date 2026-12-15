"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { wedding } from "@/config/wedding";
import { useSwipeNavigation } from "@/components/invitation-carousel";
import { WeddingArt, type WeddingArtKind } from "@/components/wedding-art";

const art: WeddingArtKind[] = ["arrival", "mass", "photographs", "reception"];
export function ProgrammeCarousel() {
  const [index, setIndex] = useState(0);
  const count = wedding.programme.length;
  const { swipeHandlers, onKeyDown, go } = useSwipeNavigation(count, index, setIndex);
  const item = wedding.programme[index];
  return (
    <div className="av-programme refined-programme" role="region" aria-roledescription="carousel" aria-label="Explore the wedding programme" onKeyDown={onKeyDown}>
      <div className="refined-programme-times" role="group" aria-label="Choose a programme event">
        {wedding.programme.map((event, i) => <button type="button" key={event.time} aria-label={`Show event ${i + 1}: ${event.time}, ${event.title}`} aria-current={index === i ? "true" : undefined} onClick={() => setIndex(i)}>{event.time}</button>)}
      </div>
      <div className="refined-programme-shell">
        <button type="button" className="av-icon-button refined-previous" aria-label="Previous event" onClick={() => go(-1)}><ChevronLeft size={20} aria-hidden="true" /></button>
        <div className="av-programme-card refined-programme-card" {...swipeHandlers} tabIndex={0}>
          <div key={item.time} className="av-card-reveal refined-slide" role="group" aria-roledescription="slide" aria-label={`${index + 1} of ${count}`}>
            <WeddingArt kind={art[index] ?? "arrival"} />
            <div><p className="av-programme-time">{item.time} <span>Sri Lanka time</span></p><h3 className="display-serif av-programme-title">{item.title}</h3><p className="av-programme-note">{item.note}</p></div>
          </div>
        </div>
        <button type="button" className="av-icon-button refined-next" aria-label="Next event" onClick={() => go(1)}><ChevronRight size={20} aria-hidden="true" /></button>
      </div>
      <p className="av-interaction-hint" aria-live="polite" aria-atomic="true">{index + 1} / {count} · Swipe or select a time<span className="sr-only"> · {item.title}</span></p>
    </div>
  );
}
