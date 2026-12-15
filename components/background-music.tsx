"use client";

import { forwardRef, useCallback, useEffect, useImperativeHandle, useRef, useState } from "react";
import { Music2, Pause, Play, X } from "lucide-react";
import { weddingMusic } from "@/config/music";

export type BackgroundMusicHandle = { start: () => void };

/** Local playback is enabled only when an authorised recording is configured.
 * Otherwise guests can opt in to the official music-service player.
 */
export const BackgroundMusic = forwardRef<BackgroundMusicHandle>(function BackgroundMusic(_, ref) {
  const audioRef = useRef<HTMLAudioElement>(null);
  const frameRef = useRef<number | null>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const [playing, setPlaying] = useState(false);
  const [unavailable, setUnavailable] = useState(false);
  const [playerOpen, setPlayerOpen] = useState(false);
  const localAvailable = Boolean(weddingMusic.audioUrl) && !unavailable;
  const cancelFade = useCallback(() => {
    if (frameRef.current !== null) cancelAnimationFrame(frameRef.current);
    frameRef.current = null;
  }, []);
  const fadeIn = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;
    cancelFade();
    const start = performance.now();
    function fade(now: number) {
      if (!audio || audio.paused) { frameRef.current = null; return; }
      audio.volume = Math.max(0, Math.min(0.35, ((now - start) / 1400) * 0.35));
      if (now - start < 1400) frameRef.current = requestAnimationFrame(fade);
      else frameRef.current = null;
    }
    frameRef.current = requestAnimationFrame(fade);
  }, [cancelFade]);
  const startMusic = useCallback(() => {
    const audio = audioRef.current;
    if (!audio || audio.error || !audio.paused) return;
    audio.volume = 0;
    void audio.play().catch(() => { if (audio.paused) setPlaying(false); });
  }, []);
  useImperativeHandle(ref, () => ({ start: startMusic }), [startMusic]);
  useEffect(() => {
    const audio = audioRef.current;
    return () => { cancelFade(); audio?.pause(); };
  }, [cancelFade]);
  useEffect(() => {
    if (!playerOpen) return;
    const closeOnEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") { setPlayerOpen(false); buttonRef.current?.focus({ preventScroll: true }); }
    };
    document.addEventListener("keydown", closeOnEscape);
    return () => document.removeEventListener("keydown", closeOnEscape);
  }, [playerOpen]);
  return (
    <div className="av-music-control editorial-music">
      {localAvailable ? <audio ref={audioRef} src={weddingMusic.audioUrl} preload="none" loop onPlaying={() => { setPlaying(true); fadeIn(); }} onPause={() => { cancelFade(); setPlaying(false); }} onError={() => { cancelFade(); setPlaying(false); setUnavailable(true); }} /> : null}
      {localAvailable ? (
        <button ref={buttonRef} type="button" aria-label={playing ? "Pause background wedding music" : "Play background wedding music"} aria-pressed={playing} title={weddingMusic.title} className="av-music-button" onClick={() => { if (playing) audioRef.current?.pause(); else startMusic(); }}>
          <Music2 size={17} aria-hidden="true" /><span className="refined-music-label">{playing ? "Music on" : "Music"}</span>{playing ? <Pause size={14} aria-hidden="true" /> : <Play size={14} aria-hidden="true" />}
        </button>
      ) : (
        <button ref={buttonRef} type="button" aria-label={playerOpen ? "Close wedding music player" : "Open wedding music player"} aria-expanded={playerOpen} aria-controls={playerOpen ? "editorial-song-player" : undefined} className="av-music-button" onClick={() => setPlayerOpen(!playerOpen)}>
          <Music2 size={17} aria-hidden="true" /><span className="refined-music-label">Music</span>{playerOpen ? <X size={14} aria-hidden="true" /> : <Play size={14} aria-hidden="true" />}
        </button>
      )}
      {!localAvailable && playerOpen ? (
        <section id="editorial-song-player" className="editorial-song-panel" aria-label="Wedding song player">
          <div className="editorial-song-heading"><div><p className="kicker text-gold-deep">Our wedding song</p><p className="display-serif editorial-song-title">{weddingMusic.title}</p><p className="editorial-song-artist">{weddingMusic.artist}</p></div><button type="button" aria-label="Close music player" className="av-icon-button" onClick={() => { setPlayerOpen(false); buttonRef.current?.focus({ preventScroll: true }); }}><X size={17} aria-hidden="true" /></button></div>
          <iframe title="Official Apple Music player for The Vow" src={weddingMusic.embedUrl} allow="autoplay; encrypted-media" referrerPolicy="strict-origin-when-cross-origin" className="editorial-song-embed" loading="lazy" />
          <a href={weddingMusic.officialUrl} target="_blank" rel="noopener noreferrer" className="editorial-song-link">Listen on Apple Music</a>
        </section>
      ) : null}
    </div>
  );
});
