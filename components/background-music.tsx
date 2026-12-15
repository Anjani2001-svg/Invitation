"use client";

import { forwardRef, useCallback, useEffect, useImperativeHandle, useRef, useState } from "react";
import { Music2, Pause, Play } from "lucide-react";
import { weddingMusic } from "@/config/music";

export type BackgroundMusicHandle = { start: () => void };

/** Play immediately inside the envelope gesture. Never open an external player. */
export const BackgroundMusic = forwardRef<BackgroundMusicHandle>(function BackgroundMusic(_, ref) {
  const audioRef = useRef<HTMLAudioElement>(null);
  const frameRef = useRef<number | null>(null);
  const requestedRef = useRef(false);
  const fallbackRef = useRef(false);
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
    const initial = audio.volume;
    function fade(now: number) {
      if (!audio || audio.paused) { frameRef.current = null; return; }
      const t = Math.max(0, Math.min(1, (now - start) / 1200));
      audio.volume = initial + (0.5 - initial) * t;
      if (t < 1) frameRef.current = requestAnimationFrame(fade);
      else frameRef.current = null;
    }
    frameRef.current = requestAnimationFrame(fade);
  }, [cancelFade]);
  const startMusic = useCallback(() => {
    const audio = audioRef.current;
    if (!audio || !audio.paused) return;
    requestedRef.current = true;
    setUnavailable(false);
    audio.volume = 0.05;
    void audio.play().catch(() => { if (audio.paused) setPlaying(false); });
  }, []);
  useImperativeHandle(ref, () => ({ start: startMusic }), [startMusic]);
  useEffect(() => {
    const audio = audioRef.current;
    return () => { cancelFade(); audio?.pause(); };
  }, [cancelFade]);
  function handleError() {
    cancelFade(); setPlaying(false);
    const audio = audioRef.current;
    if (audio && !fallbackRef.current && weddingMusic.audioUrl !== weddingMusic.fallbackUrl) {
      fallbackRef.current = true;
      audio.src = weddingMusic.fallbackUrl;
      audio.load();
      if (requestedRef.current) startMusic();
      return;
    }
    setUnavailable(true);
  }
  return (
    <div className="av-music-control editorial-music">
      <audio ref={audioRef} src={weddingMusic.audioUrl} preload="auto" loop onPlaying={() => { setPlaying(true); setUnavailable(false); fadeIn(); }} onPause={() => { cancelFade(); setPlaying(false); }} onError={handleError} />
      <button type="button" aria-label={playing ? "Pause background wedding music" : "Play background wedding music"} aria-pressed={playing} title={unavailable ? "Audio unavailable. Tap to retry." : playing ? "Pause music" : "Play music"} className="av-music-button" onClick={() => {
        if (playing) { requestedRef.current = false; audioRef.current?.pause(); }
        else { if (unavailable) audioRef.current?.load(); startMusic(); }
      }}>
        <Music2 size={17} aria-hidden="true" /><span className="refined-music-label">{playing ? "Music on" : "Music"}</span>{playing ? <Pause size={14} aria-hidden="true" /> : <Play size={14} aria-hidden="true" />}
      </button>
    </div>
  );
});
