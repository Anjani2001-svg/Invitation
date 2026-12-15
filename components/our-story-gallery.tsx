"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { Maximize2, X } from "lucide-react";
import { galleryPhotos } from "@/config/gallery";
import { CarouselControls, useSwipeNavigation } from "@/components/invitation-carousel";
import { BotanicalSprig } from "@/components/ornaments";

/** The supplied portrait is the hero, not a repeated mid-page gallery. */
export function OurStoryGallery() {
  const [index, setIndex] = useState(0);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const count = galleryPhotos.length;
  const photo = galleryPhotos[index];
  const galleryNav = useSwipeNavigation(count, index, setIndex);
  const modalNav = useSwipeNavigation(count, index, setIndex);
  function openPhoto() {
    if (!galleryNav.consumeSwipe()) dialogRef.current?.showModal();
  }
  return (
    <div className="refined-portrait" role="region" aria-label="Couple photographs" onKeyDown={galleryNav.onKeyDown}>
      <div className="refined-portrait-frame">
        <button ref={triggerRef} type="button" onClick={openPhoto} {...galleryNav.swipeHandlers} className="refined-portrait-image av-gallery-trigger" aria-label={`View full photograph: ${photo.alt}`}>
          <Image key={photo.src} src={photo.src} alt={photo.alt} fill priority={index === 0} sizes="(max-width: 767px) 80vw, (max-width: 1100px) 42vw, 440px" style={{ objectPosition: photo.position ?? "center" }} className="object-cover av-card-reveal" draggable={false} />
          <span className="av-photo-expand"><Maximize2 size={17} aria-hidden="true" /></span>
        </button>
        <BotanicalSprig className="refined-portrait-sprig" />
      </div>
      <CarouselControls count={count} index={index} setIndex={setIndex} label="photograph" />
      <dialog ref={dialogRef} className="av-photo-dialog" aria-label="Full-size couple photographs" onClose={() => triggerRef.current?.focus({ preventScroll: true })} onClick={(e) => { if (e.target === e.currentTarget) dialogRef.current?.close(); }} onKeyDown={(e) => { e.stopPropagation(); modalNav.onKeyDown(e); }}>
        <div className="av-photo-dialog-inner">
          <button type="button" className="av-icon-button av-dialog-close" onClick={() => dialogRef.current?.close()} aria-label="Close photograph" autoFocus><X size={20} aria-hidden="true" /></button>
          <div className="av-photo-full" {...modalNav.swipeHandlers}><Image key={photo.src} src={photo.src} alt={photo.alt} fill sizes="(max-width: 768px) 90vw, 700px" className="object-contain" draggable={false} /></div>
          <p className="display-serif text-xl italic text-sage-dark">{photo.caption}</p>
          <CarouselControls count={count} index={index} setIndex={setIndex} label="photograph" />
          {count > 1 ? <p className="av-interaction-hint" aria-live="polite">Photograph {index + 1} of {count}</p> : null}
        </div>
      </dialog>
    </div>
  );
}
