"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Music2, Pause, Play } from "lucide-react";

/** Mounted only after the intro is paused and removed, so audio cannot overlap it. */
export function BackgroundMusic() {
  const audioRef = useRef<HTMLAudioElement>(null);
  const frameRef = useRef<number | null>(null);
  const [playing, setPlaying] = useState(false);
  const [unavailable, setUnavailable] = useState(false);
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
      if (!audio || audio.paused) return;
      audio.volume = Math.min(0.35, ((now - start) / 1400) * 0.35);
      if (now - start < 1400) frameRef.current = requestAnimationFrame(fade);
      else frameRef.current = null;
    }
    frameRef.current = requestAnimationFrame(fade);
  }, [cancelFade]);
  const startMusic = useCallback(() => {
    const audio = audioRef.current;
    if (!audio || audio.error) return;
    audio.volume = 0;
    // Browsers may require a fresh tap after the video ends. The control remains available.
    void audio.play().catch(() => { if (audio.paused) setPlaying(false); });
  }, []);
  useEffect(() => {
    const audio = audioRef.current;
    startMusic();
    return () => { cancelFade(); audio?.pause(); };
  }, [startMusic, cancelFade]);
  return (
    <div className="av-music-control">
      <audio ref={audioRef} src="/music.mp3" preload="none" loop onPlaying={() => { setPlaying(true); fadeIn(); }} onPause={() => { cancelFade(); setPlaying(false); }} onError={() => { cancelFade(); setPlaying(false); setUnavailable(true); }} />
      <button type="button" disabled={unavailable} aria-label={unavailable ? "Wedding music unavailable" : playing ? "Pause background wedding music" : "Play background wedding music"} aria-pressed={playing} className="av-music-button" onClick={() => { if (playing) audioRef.current?.pause(); else startMusic(); }}>
        <Music2 size={17} aria-hidden="true" />
        <span>{unavailable ? "Music unavailable" : playing ? "Music on" : "Play music"}</span>
        {!unavailable && (playing ? <Pause size={14} aria-hidden="true" /> : <Play size={14} aria-hidden="true" />)}
      </button>
    </div>
  );
}
