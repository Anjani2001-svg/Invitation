"use client";

import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { ArrowRight, ArrowUpRight, CalendarDays, Church, Heart, MapPin, Navigation, Phone, Play } from "lucide-react";
import { wedding, coupleNames } from "@/config/wedding";
import { Countdown } from "@/components/countdown";
import { EventCard } from "@/components/event-card";
import { BotanicalSprig, DividerOrnament, SacredSeal, TinyCross } from "@/components/ornaments";
import { Reveal } from "@/components/reveal";
import { RsvpForm } from "@/components/rsvp-form";
import { SectionTitle } from "@/components/section-title";
import { UsaTimeSelector } from "@/components/usa-time-selector";
import { type UsTimeZone } from "@/lib/us-time";
import { InvitationFeathers } from "@/components/invitation-feathers";
import { OurStoryGallery } from "@/components/our-story-gallery";
import { ProgrammeCarousel } from "@/components/programme-carousel";
import { BackgroundMusic } from "@/components/background-music";
import { CopyAddress } from "@/components/copy-address";

// UPDATED: one explicit sequence; the invitation is not mounted until the video fades.
const INTRO_VIDEO = "/videos/intro.mp4";
const INTRO_POSTER = "/church-entrance-poster.jpg";
type IntroPhase = "envelope" | "opening" | "video" | "fading" | "invitation";

const NAV = [["#home", "Home"], ["#details", "Details"], ["#rsvp", "RSVP"], ["#location", "Location"]] as const;

export function WeddingExperience() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const skipRef = useRef<HTMLButtonElement>(null);
  const homeRef = useRef<HTMLElement>(null);
  const timerRef = useRef<number | null>(null);
  const reduced = useReducedMotion();
  const [phase, setPhase] = useState<IntroPhase>("envelope");
  const phaseRef = useRef<IntroPhase>("envelope");
  const [needsPlay, setNeedsPlay] = useState(false);
  const [videoError, setVideoError] = useState(false);
  const opened = phase === "invitation";
  const opening = phase === "opening";
  const [guest, setGuest] = useState("");
  const [usZone, setUsZone] = useState<UsTimeZone>("America/New_York");
  const [venue, setVenue] = useState<"ceremony" | "reception">("ceremony");
  const isMass = venue === "ceremony";
  const place = isMass ? wedding.ceremony : wedding.location;

  useEffect(() => {
    // Personalised greeting: share the link as ?guest=Mr.%20and%20Mrs.%20Silva
    const q = new URLSearchParams(window.location.search);
    setGuest((q.get("guest") ?? q.get("to") ?? "").slice(0, 80));
  }, []);

  useEffect(() => {
    if (opened) return;
    const body = document.body;
    const root = document.documentElement;
    const prevBody = body.style.overflow;
    const prevRoot = root.style.overflow;
    body.style.overflow = "hidden";
    root.style.overflow = "hidden";
    return () => {
      body.style.overflow = prevBody;
      root.style.overflow = prevRoot;
    };
  }, [opened]);

  useEffect(() => () => {
    if (timerRef.current !== null) window.clearTimeout(timerRef.current);
  }, []);

  useEffect(() => {
    if (phase === "video") skipRef.current?.focus({ preventScroll: true });
    if (phase === "invitation") {
      // Honour direct section links after the intro, without exposing content before it.
      const target = document.getElementById(window.location.hash.slice(1));
      if (target && target.id !== "top") target.scrollIntoView({ behavior: "instant" });
      else {
        window.scrollTo({ top: 0, behavior: "instant" });
        homeRef.current?.focus({ preventScroll: true });
      }
    }
  }, [phase]);

  function changePhase(next: IntroPhase) {
    phaseRef.current = next;
    setPhase(next);
  }

  function afterTransition(callback: () => void, milliseconds: number) {
    if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    if (milliseconds === 0) {
      timerRef.current = null;
      callback();
      return;
    }
    timerRef.current = window.setTimeout(() => {
      timerRef.current = null;
      callback();
    }, milliseconds);
  }

  function playIntro() {
    const video = videoRef.current;
    if (!video || video.error) {
      setVideoError(true);
      return;
    }
    // A visible retry is available if a browser rejects unmuted playback.
    void video.play().catch(() => {
      if (phaseRef.current === "video") setNeedsPlay(true);
    });
  }

  function openInvitation() {
    if (phaseRef.current !== "envelope") return;
    const video = videoRef.current;
    if (reduced) {
      changePhase("video");
      playIntro(); // direct user gesture, including iOS
      return;
    }
    changePhase("opening");
    if (video && !video.error) {
      // Request unmuted playback synchronously from the tap to unlock this
      // element. Hold it at the first frame until the two lace flaps open.
      void video.play().then(() => {
        if (phaseRef.current === "opening") {
          video.pause();
          video.currentTime = 0;
        }
      }).catch(() => { /* retry at the video stage */ });
    } else {
      setVideoError(true);
    }
    afterTransition(() => {
      if (phaseRef.current !== "opening") return;
      changePhase("video");
      // This also covers a slow preload. If the second play is denied,
      // the explicit Play video button and Skip remain available.
      if (video && video.currentTime > 0) video.currentTime = 0;
      playIntro();
    }, 850);
  }

  function finishIntro() {
    if (phaseRef.current !== "video") return;
    changePhase("fading");
    videoRef.current?.pause();
    // BackgroundMusic mounts only once the intro is paused and removed.
    afterTransition(() => changePhase("invitation"), reduced ? 0 : 450);
  }

  const btn = "gilded-button inline-flex min-h-12 items-center justify-center gap-2 rounded-sm bg-sage-dark px-7 text-[11px] font-semibold uppercase tracking-[.14em] text-white transition-colors hover:bg-sage-deep";

  return (
    <>
      {/* UPDATED: preloaded video and closed envelope, isolated from the invitation. */}
      {!opened ? (
        <div className="intro-shell" role="dialog" aria-modal="true"
          aria-label={phase === "envelope" || opening ? "Open your wedding invitation" : "Wedding introduction"}>
          <div className={`intro-video-stage${phase === "fading" ? " intro-video-fading" : ""}`}
            aria-hidden={phase === "envelope" || opening}
            inert={phase !== "video"}>
            <video ref={videoRef} className="intro-video" src={INTRO_VIDEO}
              poster={INTRO_POSTER} preload="auto" playsInline
              onPlaying={() => { setNeedsPlay(false); setVideoError(false); }}
              onPause={() => { if (phaseRef.current === "video" && !videoRef.current?.ended) setNeedsPlay(true); }}
              onEnded={() => { if (phaseRef.current === "video") finishIntro(); }}
              onError={() => setVideoError(true)} />
            <button ref={skipRef} type="button" className="intro-skip" hidden={phase !== "video"} onClick={finishIntro}>Skip</button>
            {videoError ? (
              <p className="intro-media-message" role="status">The video is unavailable. You can skip to the invitation.</p>
            ) : needsPlay ? (
              <button type="button" className="intro-play" onClick={playIntro}>
                <Play className="h-4 w-4" aria-hidden="true" /> Play video
              </button>
            ) : null}
          </div>

          {(phase === "envelope" || opening) ? (
            <div className={`envelope-stage${opening ? " is-opening" : ""}`}>
              <button type="button" onClick={openInvitation} aria-label="Tap to open the wedding invitation"
                disabled={opening} className="envelope-button">
                <span className="envelope-door envelope-door-left" aria-hidden="true" />
                <span className="envelope-door envelope-door-right" aria-hidden="true" />
                <span className="av-envelope-seal" aria-hidden="true"><TinyCross /><svg viewBox="0 0 48 24" fill="none"><circle cx="18" cy="12" r="9" stroke="currentColor" strokeWidth="1.2"/><circle cx="30" cy="12" r="9" stroke="currentColor" strokeWidth="1.2"/></svg></span>
                <span className="envelope-hint">Tap to open</span>
              </button>
            </div>
          ) : null}
        </div>
      ) : null}

      {opened ? (
      <div id="top" className="invitation-page">
        <div className="invitation-backdrop" aria-hidden="true" />
        <InvitationFeathers />
        <div className="invitation-content">

        <header className="sticky top-0 z-30 border-b border-gold/20 bg-ivory">
          <div className="invitation-header-inner mx-auto max-w-6xl">
            <a href="#home" className="flex shrink-0 items-center gap-2 display-serif text-2xl text-sage-dark" aria-label="Back to top">
              {wedding.bride[0]}<span className="italic text-gold">&</span>{wedding.groom[0]}<TinyCross className="h-4 w-4 text-gold" />
            </a>
            <BackgroundMusic />
            <nav aria-label="Wedding sections" className="invitation-nav flex flex-wrap items-center justify-end gap-x-3 gap-y-1 sm:gap-8">
              {NAV.map(([href, label]) => <a key={href} href={href} className="text-[10px] font-semibold uppercase tracking-[.14em] text-muted hover:text-sage-dark sm:text-[11px]">{label}</a>)}
            </nav>
          </div>
        </header>

        <main>
          <section id="home" ref={homeRef} tabIndex={-1} className="catholic-hero relative isolate flex min-h-[calc(100svh-3.5rem)] flex-col items-center justify-center overflow-hidden px-5 py-16 text-center">
            <Reveal className="hero-stationery relative">
              <div className="hero-crest" aria-hidden="true">
                <BotanicalSprig className="hero-sprig hero-sprig-left" />
                <TinyCross className="h-7 w-7 text-sage-dark" />
                <BotanicalSprig className="hero-sprig hero-sprig-right" />
              </div>
              <p className="kicker mt-4 text-gold-deep">The Wedding of</p>
              <h1 className="display-serif mt-6 text-[clamp(3.8rem,15vw,8rem)] leading-[.85] tracking-[-.05em] text-sage-deep">
                {wedding.bride}<span className="my-2 block text-[.5em] italic text-gold-deep">and</span>{wedding.groom}
              </h1>
              <p className="hero-date mt-8 text-[11px] font-semibold uppercase tracking-[.22em] text-sage-dark">{wedding.date.display}</p>
              <a href="#invitation" className="hero-scroll mt-10 inline-flex flex-col items-center gap-2 text-[10px] uppercase tracking-[.2em] text-muted hover:text-sage-dark">
                Scroll down <ArrowRight className="scroll-cue h-4 w-4 text-gold" aria-hidden="true" />
              </a>
            </Reveal>
          </section>

          <section id="invitation" className="story-bloom relative overflow-hidden px-6 py-20 text-center sm:py-28">
            <Reveal className="mx-auto max-w-2xl">
              {guest ? <p className="display-serif text-2xl italic text-sage-dark">Dear {guest},</p> : null}
              <p className="display-serif mt-5 text-2xl italic leading-relaxed text-sage-dark">With joy and the blessings of our families,</p>
              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                {[wedding.families.bride, wedding.families.groom].map((f) => <p key={f} className="display-serif text-2xl text-charcoal">{f}</p>)}
              </div>
              <p className="mt-6 text-sm leading-7 text-muted">invite you to celebrate the marriage of their beloved children</p>
              <OurStoryGallery />
              <p className="display-serif text-5xl text-charcoal">{wedding.bride}<span className="mx-3 italic text-gold-deep">&</span>{wedding.groom}</p>
              <a href="#rsvp" className="mt-4 inline-block text-[11px] font-semibold uppercase tracking-[.2em] text-sage-dark underline-offset-4 hover:underline">{wedding.date.display}</a>
              <p className="mx-auto mt-8 max-w-xl text-[15px] leading-[2] text-muted">{wedding.invitation.body}</p>
              <div className="blessing-wash relative mt-10 border-y border-line px-4 py-9 sm:px-7">
                <TinyCross className="mx-auto h-7 w-7 text-gold" />
                <p className="display-serif mt-3 text-[clamp(1.5rem,4vw,2.1rem)] italic leading-snug text-sage-dark">“What God has joined together, let no one separate.”</p>
                <p className="kicker mt-4 text-gold-deep">Matthew 19:6</p>
              </div>
              <a href="#details" className="mt-10 inline-flex flex-col items-center gap-2 text-[10px] uppercase tracking-[.2em] text-muted hover:text-sage-dark">Explore <ArrowRight className="scroll-cue h-4 w-4 text-gold" aria-hidden="true" /></a>
            </Reveal>
          </section>

          <section id="details" className="bg-paper px-6 py-20 sm:py-28">
            <div className="mx-auto max-w-5xl">
              <Reveal><SectionTitle eyebrow="Our celebration" title="The Details" description="Here is how we plan to spend the day with you, from the Nuptial Mass to our evening reception." /></Reveal>
              <div className="detail-links mx-auto mt-10 max-w-2xl">
                {[["#programme", "The Programme", "Order of the day", Church], ["#location", "The Venues", "Church & reception", MapPin], ["#rsvp", "Kindly RSVP", "Let us know", Heart]].map(([href, t, d, Icon]) => {
                  const I = Icon as typeof Church;
                  return <a key={href as string} href={href as string} className="detail-link">
                    <I className="h-6 w-6 shrink-0 text-gold-deep" strokeWidth={1.4} aria-hidden="true" />
                    <span className="min-w-0"><span className="display-serif block text-2xl text-charcoal">{t as string}</span><span className="mt-1 block text-xs text-muted">{d as string}</span></span>
                    <ArrowRight className="ml-auto h-4 w-4 shrink-0 text-gold-deep" strokeWidth={1.4} aria-hidden="true" />
                  </a>;
                })}
              </div>
            </div>
          </section>

          <Countdown />

          <section id="programme" className="px-6 py-20 sm:py-28">
            <div className="mx-auto max-w-5xl">
              <Reveal><SectionTitle eyebrow={wedding.date.display} title="The Programme" /></Reveal>
              <ProgrammeCarousel />
              <ol className="relative mx-auto mt-12 max-w-xl text-center">
                {wedding.programme.map((p) => (
                  <li key={p.time} className="programme-entry relative pb-9 last:pb-0"><Reveal>
                    <p className="text-[11px] font-semibold uppercase tracking-[.16em] text-gold-deep">{p.time}</p>
                    <p className="display-serif text-2xl text-charcoal">{p.title}</p><p className="text-sm text-muted">{p.note}</p>
                  </Reveal></li>
                ))}
              </ol>
              <UsaTimeSelector value={usZone} onChange={setUsZone} />
              <div className="mt-8 grid gap-6 md:grid-cols-2">
                <Reveal className="h-full"><EventCard number="01" eventKind="ceremony" usZone={usZone} icon={<Church className="h-6 w-6" strokeWidth={1.35} aria-hidden="true" />} event={wedding.ceremony} /></Reveal>
                <Reveal className="h-full" delay={0.12}><EventCard number="02" eventKind="reception" usZone={usZone} icon={<Heart className="h-6 w-6" strokeWidth={1.35} aria-hidden="true" />} event={wedding.reception} /></Reveal>
              </div>
              {wedding.dressCode ? <p className="mt-8 text-center text-xs text-muted"><span className="font-semibold uppercase tracking-[.16em] text-sage-dark">Dress code</span> · {wedding.dressCode}</p> : null}
            </div>
          </section>

          <section id="location" className="bg-paper px-6 py-20 sm:py-28">
            <div className="mx-auto max-w-5xl">
              <Reveal><SectionTitle eyebrow="Where to find us" title={wedding.location.title} /></Reveal>
              <div className="mt-10 overflow-hidden border border-line bg-ivory">
                <div role="group" aria-label="Choose a venue" className="grid grid-cols-2 gap-2 p-2">
                  {([["ceremony", "Nuptial Mass", Church], ["reception", "Reception", Heart]] as const).map(([k, label, I]) => (
                    <button key={k} type="button" aria-pressed={venue === k} onClick={() => setVenue(k)}
                      className={`flex min-h-12 items-center justify-center gap-2 rounded-sm border text-xs font-semibold transition-colors ${venue === k ? "border-gold bg-sage-dark text-white" : "border-line bg-ivory text-sage-dark hover:bg-sage-light"}`}>
                      <I className="h-4 w-4" aria-hidden="true" />{label}
                    </button>
                  ))}
                </div>
                <div key={venue} className="av-venue-reveal grid lg:grid-cols-[.85fr_1.15fr]">
                  <div className="flex flex-col justify-center px-7 py-10 sm:px-10">
                    <p className="kicker text-gold-deep">{isMass ? "The sacred ceremony" : "Our reception venue"}</p>
                    <h3 className="display-serif mt-3 text-4xl leading-tight">{place.venue}</h3>
                    <p className="mt-4 text-sm text-muted">{place.address}</p>
                    <p className="mt-1 text-sm text-sage-dark">{wedding.date.display} · {isMass ? wedding.ceremony.time : wedding.reception.time} <span className="text-muted">(Sri Lanka)</span></p>
                    <div className="mt-7 flex flex-wrap items-start gap-3">
                    <a href={place.directionsUrl} target="_blank" rel="noopener noreferrer" className={`${btn} self-start`}><Navigation className="h-4 w-4" aria-hidden="true" />Open Google Maps <ArrowUpRight className="h-4 w-4" aria-hidden="true" /></a>
                    <CopyAddress key={venue} address={`${place.venue}, ${place.address}`} />
                    </div>
                  </div>
                  <div className="relative min-h-[300px] bg-sage-light/50">
                    <iframe key={venue} title={`Google Maps: ${place.venue}`} src={place.mapEmbedUrl} className="absolute inset-0 h-full w-full border-0" loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen />
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section id="rsvp" className="rsvp-wash relative overflow-hidden px-6 py-20 sm:py-28">
            <div className="relative mx-auto max-w-[740px]">
              <Reveal><SectionTitle eyebrow="The pleasure of your company" title="Kindly RSVP" description={wedding.rsvp.deadline} /></Reveal>
              <Reveal delay={0.1} className="mt-10 border-y border-line bg-ivory p-4 sm:p-11"><RsvpForm /></Reveal>
            </div>
          </section>
        </main>

        <footer className="footer-wash px-6 pb-24 pt-20 text-center">
          <div className="sacred-glow mx-auto w-fit"><SacredSeal className="h-20 w-20" /></div>
          <p className="kicker mt-6 text-gold-deep">Save the date</p>
          <p className="display-serif mt-3 text-5xl text-charcoal">{wedding.date.short}</p>
          <p className="mx-auto mt-4 max-w-sm text-sm text-muted">{wedding.invitation.signoff}</p>
          <DividerOrnament className="mt-6" />
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <a href="#programme" className={btn}><CalendarDays className="h-4 w-4" aria-hidden="true" />Add to calendar</a>
            {wedding.contacts.map((c) => <a key={c.tel} href={`tel:${c.tel}`} className="inline-flex min-h-12 items-center gap-2 rounded-sm border border-gold/40 bg-ivory px-6 text-[11px] font-semibold uppercase tracking-[.12em] text-sage-dark hover:bg-sage-light"><Phone className="h-4 w-4" aria-hidden="true" />{c.label}</a>)}
          </div>
          <p className="display-serif mt-10 text-3xl text-charcoal">{coupleNames}</p>
          <p className="mt-2 text-[10px] uppercase tracking-[.16em] text-muted">With God&apos;s grace and all our love</p>
        </footer>
        </div>
      </div>
      ) : null}
    </>
  );
}
