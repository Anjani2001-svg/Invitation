"use client";

import { useState } from "react";
import { wedding } from "@/config/wedding";
import { CarouselControls, useSwipeNavigation } from "@/components/invitation-carousel";
import { WeddingArt, type WeddingArtKind } from "@/components/wedding-art";

const art: WeddingArtKind[] = ["arrival", "mass", "photographs", "reception"];

export function ProgrammeCarousel() {
  const [index, setIndex] = useState(0);
  const count = wedding.programme.length;
  const { swipeHandlers, onKeyDown } = useSwipeNavigation(count, index, setIndex);
  const item = wedding.programme[index];
  return (
    <div className="av-programme mx-auto mt-10 max-w-xl" role="region" aria-roledescription="carousel" aria-label="Explore the wedding programme" onKeyDown={onKeyDown}>
      <div className="av-stationery-card av-programme-card" {...swipeHandlers} tabIndex={0}>
        <div key={item.time} className="av-card-reveal" role="group" aria-roledescription="slide" aria-label={`${index + 1} of ${count}`}>
          <p className="kicker text-gold-deep">The celebration &nbsp; / &nbsp; {String(index + 1).padStart(2, "0")}</p>
          <WeddingArt kind={art[index] ?? "arrival"} />
          <p className="av-programme-time">{item.time} <span>Sri Lanka time</span></p>
          <h3 className="display-serif av-programme-title">{item.title}</h3>
          <p className="av-programme-note">{item.note}</p>
        </div>
      </div>
      <CarouselControls count={count} index={index} setIndex={setIndex} label="event" />
      <p className="av-interaction-hint" aria-live="polite" aria-atomic="true">{index + 1} of {count} · {item.title}<span className="av-hint-secondary"> — Swipe or use the arrows</span></p>
    </div>
  );
}
