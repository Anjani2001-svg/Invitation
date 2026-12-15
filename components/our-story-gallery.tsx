"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { Maximize2, X } from "lucide-react";
import { galleryPhotos } from "@/config/gallery";
import { CarouselControls, useSwipeNavigation } from "@/components/invitation-carousel";

export function OurStoryGallery() {
  const [index, setIndex] = useState(0);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const count = galleryPhotos.length;
  const photo = galleryPhotos[index];
  const galleryNav = useSwipeNavigation(count, index, setIndex);
  const modalNav = useSwipeNavigation(count, index, setIndex);
  function openPhoto() {
    if (galleryNav.consumeSwipe()) return;
    dialogRef.current?.showModal();
  }
  return (
    <div className="av-story-gallery" role="region" aria-label="Our story photographs" onKeyDown={galleryNav.onKeyDown}>
      <div className="wedding-photo-wrap relative mx-auto my-10 w-full max-w-[340px] py-8">
        <div className="wedding-photo-card relative mx-auto w-[84%]">
          <button ref={triggerRef} type="button" onClick={openPhoto} {...galleryNav.swipeHandlers} className="wedding-photo-image av-gallery-trigger relative block aspect-[4/4.95] w-full overflow-hidden bg-sage-light" aria-label={`View full photograph: ${photo.alt}`}>
            <Image key={photo.src} src={photo.src} alt={photo.alt} fill priority={index === 0} sizes="(max-width: 420px) 72vw, 290px" style={{ objectPosition: photo.position ?? "center" }} className="object-cover av-card-reveal" draggable={false} />
            <span className="av-photo-expand"><Maximize2 size={17} aria-hidden="true" /></span>
          </button>
          <div className="flex min-h-14 items-center justify-center px-1"><span className="wedding-photo-note">{photo.caption}</span></div>
        </div>
      </div>
      <p className="av-interaction-hint -mt-5 mb-7">Our story · Tap to view photograph{count > 1 ? "s" : ""}</p>
      <CarouselControls count={count} index={index} setIndex={setIndex} label="photograph" />
      <dialog ref={dialogRef} className="av-photo-dialog" aria-label="Our story full-size photographs" onClose={() => triggerRef.current?.focus({ preventScroll: true })} onClick={(e) => { if (e.target === e.currentTarget) dialogRef.current?.close(); }} onKeyDown={(e) => { e.stopPropagation(); modalNav.onKeyDown(e); }}>
        <div className="av-photo-dialog-inner">
          <button type="button" className="av-icon-button av-dialog-close" onClick={() => dialogRef.current?.close()} aria-label="Close photograph" autoFocus><X size={20} aria-hidden="true" /></button>
          <div className="av-photo-full" {...modalNav.swipeHandlers}>
            <Image key={photo.src} src={photo.src} alt={photo.alt} fill sizes="(max-width: 768px) 90vw, 700px" className="object-contain" draggable={false} />
          </div>
          <p className="display-serif text-xl italic text-sage-dark">{photo.caption}</p>
          <CarouselControls count={count} index={index} setIndex={setIndex} label="photograph" />
          {count > 1 ? <p className="av-interaction-hint" aria-live="polite">Photograph {index + 1} of {count}</p> : null}
        </div>
      </dialog>
    </div>
  );
}
