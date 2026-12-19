"use client";

import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import { ArrowDown, Church, Heart, Phone, ChevronDown, Globe2 } from "lucide-react";
import { wedding, coupleNames } from "@/config/wedding";
import { Countdown } from "@/components/countdown";
import { EventCard } from "@/components/event-card";
import { TinyCross, DividerOrnament } from "@/components/ornaments";
import { Reveal } from "@/components/reveal";
import { RsvpForm } from "@/components/rsvp-form";
import { UsaTimeSelector } from "@/components/usa-time-selector";
import { getUsWeddingTime, type UsTimeZone } from "@/lib/us-time";
import { getWeddingCalendarEvent } from "@/lib/calendar";
import { OurStoryGallery } from "@/components/our-story-gallery";
import { ProgrammeCarousel } from "@/components/programme-carousel";
import { BackgroundMusic, type BackgroundMusicHandle } from "@/components/background-music";
import { EnvelopeOpening } from "@/components/envelope-opening";
import { InvitationLinkCreator } from "@/components/invitation-link-creator";
import { InvitationPetals } from "@/components/invitation-petals";
import { readInvitationLink } from "@/lib/invitation-link";

const NAV = [["#programme", "Celebration"], ["#rsvp", "RSVP"]] as const;

// Keep the initial server render neutral; resolve the URL before displaying host tools.
function subscribeToLocation(callback: () => void) {
  window.addEventListener("popstate", callback);
  return () => window.removeEventListener("popstate", callback);
}
const getLocationSearch = () => window.location.search;
const getServerSearch = () => null;

export function WeddingExperience() {
  const search = useSyncExternalStore<string | null>(subscribeToLocation, getLocationSearch, getServerSearch);
  const invitation = search === null ? null : readInvitationLink(search);
  const guest = invitation?.guestName ?? "";
  const [phase, setPhase] = useState<"closed" | "opening" | "open">("closed");
  const [petalsPaused, setPetalsPaused] = useState(false);
  const musicRef = useRef<BackgroundMusicHandle>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const startedRef = useRef(false);
  const finishOpening = useCallback(() => setPhase("open"), []);
  function openInvitation() {
    if (startedRef.current) return;
    startedRef.current = true;
    // Keep the authorised audio start inside the envelope tap gesture.
    musicRef.current?.start();
    setPhase("opening");
  }
  useEffect(() => {
    if (phase === "open") {
      window.scrollTo({ top: 0, behavior: "instant" });
      headingRef.current?.focus({ preventScroll: true });
      return;
    }
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = previous; };
  }, [phase]);
  const [usZone, setUsZone] = useState<UsTimeZone>("America/New_York");
  const massUs = getUsWeddingTime(getWeddingCalendarEvent("ceremony").startIso, usZone);
  const receptionUs = getUsWeddingTime(getWeddingCalendarEvent("reception").startIso, usZone);

  return (
    <div id="top" className="invitation-page refined-invitation editorial-invitation" data-opened={phase === "open"}>
      <div className="invitation-backdrop" aria-hidden="true" />
      <div className="invitation-content" inert={phase !== "open"}>
        <header className="refined-header">
          <div className="refined-header-inner">
            <a href="#home" className="refined-monogram display-serif" aria-label="Back to top">{wedding.bride[0]}<span>&amp;</span>{wedding.groom[0]}<TinyCross className="h-3 w-3 text-gold" /></a>
            <nav aria-label="Wedding sections" className="refined-nav">
              {NAV.map(([href, label]) => <a key={href} href={href}>{label}</a>)}
            </nav>
            <BackgroundMusic ref={musicRef} />
          </div>
        </header>

        <main>
          {/* Only the supplied envelope precedes this photo-led invitation; no intro video. */}
          <section id="home" className="refined-hero">
            <div className="refined-hero-grid">
              <div className="refined-hero-copy">
                <div className="hero-crest" aria-hidden="true"><TinyCross className="h-6 w-6 text-gold-deep" /></div>
                <p className="kicker text-gold-deep">The wedding of</p>
                <h1 ref={headingRef} tabIndex={-1} className="display-serif refined-names">{wedding.bride}<span>&amp;</span>{wedding.groom}</h1>
                <p className="refined-date">{wedding.date.display}</p>
                {guest ? <p className="refined-guest display-serif">Dear {guest},</p> : null}
                <p className="refined-hero-line display-serif">We joyfully invite you to celebrate our marriage.</p>
                <a href="#rsvp" className="refined-rsvp-cta">Kindly RSVP <Heart size={16} aria-hidden="true" /></a>
              </div>
              <OurStoryGallery active={phase !== "closed"} />
            </div>
            <a href="#invitation" className="refined-scroll-link">Discover our day <ArrowDown size={15} aria-hidden="true" /></a>
          </section>

          <section id="invitation" className="refined-section refined-blessing">
            <Reveal className="mx-auto max-w-2xl text-center">
              <p className="kicker text-gold-deep">With the blessings of our families</p>
              <div className="refined-family display-serif">
                <p>{wedding.families.bride}</p><span>&amp;</span><p>{wedding.families.groom}</p>
              </div>
              <p className="refined-intro">With grateful hearts, we invite you to witness our marriage before God and keep us in your prayers.</p>
              <DividerOrnament className="my-5" />
              <blockquote className="refined-verse display-serif">“What God has joined together, let no one separate.”</blockquote>
              <p className="kicker mt-3 text-gold-deep">Matthew 19:6</p>
            </Reveal>
          </section>

          <Countdown />

          <section id="programme" className="refined-section refined-celebration">
            <span id="details" className="refined-anchor" aria-hidden="true" />
            <Reveal className="refined-section-heading">
              <p className="kicker text-gold-deep">Holy Matrimony &amp; Reception</p>
              <h2 className="display-serif">Our celebration</h2>
              <p>Explore the order of the day.</p>
            </Reveal>
            <ProgrammeCarousel />
            <div id="location" className="refined-venues">
              <EventCard eventKind="ceremony" icon={<Church size={20} strokeWidth={1.5} aria-hidden="true" />} event={wedding.ceremony} />
              <EventCard eventKind="reception" icon={<Heart size={20} strokeWidth={1.5} aria-hidden="true" />} event={wedding.reception} />
            </div>
            {wedding.dressCode ? <p className="refined-dress"><strong>Dress code</strong> · {wedding.dressCode}</p> : null}
            <details className="refined-disclosure refined-international">
              <summary><Globe2 size={17} aria-hidden="true" /> <span>International guest information</span><ChevronDown size={16} aria-hidden="true" /></summary>
              <div className="refined-disclosure-content">
                <UsaTimeSelector value={usZone} onChange={setUsZone} />
                <div className="refined-time-results" aria-live="polite">
                  <div><span>Nuptial Mass</span><strong>{massUs.time}</strong><small>{massUs.date}</small></div>
                  <div><span>Reception</span><strong>{receptionUs.time}</strong><small>{receptionUs.date}</small></div>
                </div>
              </div>
            </details>
          </section>

          <section id="rsvp" className="refined-section refined-rsvp">
            <Reveal className="refined-section-heading"><p className="kicker text-gold-deep">The pleasure of your company</p><h2 className="display-serif">Kindly RSVP</h2><p>{wedding.rsvp.deadline}</p></Reveal>
            <Reveal className="refined-rsvp-panel"><RsvpForm key={guest} initialName={guest} /></Reveal>
          </section>
          {invitation && !invitation.isPersonalised ? <InvitationLinkCreator /> : null}
        </main>

        <footer className="refined-footer text-center">
          <TinyCross className="mx-auto h-7 w-7 text-gold-deep" />
          <h2 className="display-serif mt-4">With love &amp; blessings</h2>
          <p>Thank you for sharing in the joy of our special day.</p>
          <p className="display-serif refined-footer-names">{coupleNames}</p>
          <div className="refined-contacts">
            {wedding.contacts.map((c) => <a key={c.tel} href={`tel:${c.tel}`}><Phone size={15} aria-hidden="true" />{c.label}</a>)}
          </div>
          <button type="button" className="petal-motion-control" onClick={() => setPetalsPaused((paused) => !paused)}>{petalsPaused ? "Resume petals" : "Pause petals"}</button>
        </footer>
      </div>
      {phase === "open" ? <InvitationPetals paused={petalsPaused} /> : null}
      {phase !== "open" ? <EnvelopeOpening opening={phase === "opening"} onOpen={openInvitation} onFinish={finishOpening} /> : null}
    </div>
  );
}
