"use client";

import { useCallback, useEffect, useRef, useState } from "react";

const fmt = (s: number) => {
  if (!Number.isFinite(s) || s < 0) return "0:00";
  const m = Math.floor(s / 60);
  return `${m}:${String(Math.floor(s % 60)).padStart(2, "0")}`;
};

type FsVideo = HTMLVideoElement & { webkitEnterFullscreen?: () => void };
type FsDoc = Document & { webkitFullscreenElement?: Element | null; webkitExitFullscreen?: () => void };
type FsEl = HTMLElement & { webkitRequestFullscreen?: () => void };

/**
 * Responsive demo video with a minimal custom control bar (play/pause, seek, mute, fullscreen).
 * The file is only requested once the player is near the viewport. It then autoplays (muted, looping)
 * while visible and pauses when scrolled away. A manual pause is remembered, so the video never
 * restarts on its own after the visitor has stopped it.
 */
export default function ProductDemoVideo({
  src,
  type = "video/webm",
  poster,
  label = "Product demo video",
  aspect = "16 / 9",
  className = "",
}: {
  src: string;
  type?: string;
  poster?: string;
  label?: string;
  /** CSS aspect-ratio of the source video, so it is never cropped or stretched. */
  aspect?: string;
  className?: string;
}) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [load, setLoad] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(true);
  const [inView, setInView] = useState(false);
  const userPaused = useRef(false);
  const [time, setTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [fullscreen, setFullscreen] = useState(false);
  const [failed, setFailed] = useState(false);

  // Start fetching only when the player is near the viewport.
  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setLoad(true);
          io.disconnect();
        }
      },
      { rootMargin: "400px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Track whether most of the player is visible, for autoplay / pause-when-hidden.
  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0.4 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const v = videoRef.current;
    if (!v || !load) return;
    if (!inView) {
      if (!v.paused) v.pause(); // paused by scrolling away, not by the visitor
      return;
    }
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!userPaused.current && !reduce && v.paused) void v.play().catch(() => {});
  }, [inView, load]);

  useEffect(() => {
    const onFs = () => {
      const d = document as FsDoc;
      setFullscreen((d.fullscreenElement ?? d.webkitFullscreenElement) === wrapRef.current);
    };
    document.addEventListener("fullscreenchange", onFs);
    document.addEventListener("webkitfullscreenchange", onFs);
    return () => {
      document.removeEventListener("fullscreenchange", onFs);
      document.removeEventListener("webkitfullscreenchange", onFs);
    };
  }, []);

  const toggle = useCallback(() => {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) {
      userPaused.current = false;
      void v.play().catch(() => {});
    } else {
      userPaused.current = true;
      v.pause();
    }
  }, []);

  const toggleMute = () => {
    const v = videoRef.current;
    if (!v) return;
    v.muted = !v.muted;
    setMuted(v.muted);
  };

  const toggleFullscreen = () => {
    const d = document as FsDoc;
    const wrap = wrapRef.current as FsEl | null;
    const v = videoRef.current as FsVideo | null;
    if (!wrap || !v) return;
    if (d.fullscreenElement || d.webkitFullscreenElement) {
      void (d.exitFullscreen?.() ?? d.webkitExitFullscreen?.());
    } else if (wrap.requestFullscreen) {
      void wrap.requestFullscreen().catch(() => {});
    } else if (wrap.webkitRequestFullscreen) {
      wrap.webkitRequestFullscreen();
    } else {
      v.webkitEnterFullscreen?.(); // iPhone Safari only supports fullscreen on the video itself
    }
  };

  const seek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const v = videoRef.current;
    if (!v || !duration) return;
    const t = (Number(e.target.value) / 1000) * duration;
    v.currentTime = t;
    setTime(t);
  };

  const pct = duration ? (time / duration) * 100 : 0;
  const btn =
    "grid size-10 shrink-0 place-items-center text-brand transition-colors hover:bg-tint focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand";

  return (
    <div
      ref={wrapRef}
      className={`group/video mx-auto w-full max-w-[850px] overflow-hidden bg-white shadow-[0_30px_70px_-34px_rgba(17,24,39,.45)] ring-1 ring-line ${fullscreen ? "flex flex-col justify-center bg-black" : ""} ${className}`}
    >
      <div className="relative bg-ink" style={fullscreen ? { flex: "1 1 auto" } : { aspectRatio: aspect }}>
        <video
          ref={videoRef}
          className="absolute inset-0 h-full w-full cursor-pointer object-contain"
          poster={poster}
          preload={load ? "auto" : "none"}
          muted={muted}
          loop
          playsInline
          aria-label={label}
          onClick={toggle}
          onPlay={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
          onTimeUpdate={(e) => setTime(e.currentTarget.currentTime)}
          onLoadedMetadata={(e) => setDuration(e.currentTarget.duration)}
          onDurationChange={(e) => setDuration(e.currentTarget.duration)}
          onVolumeChange={(e) => setMuted(e.currentTarget.muted)}
          onError={() => setFailed(true)}
        >
          {load && <source src={src} type={type} />}
        </video>

        {failed && <p className="absolute inset-0 grid place-items-center px-6 text-center text-sm text-white">This video couldn&rsquo;t be loaded. Please refresh and try again.</p>}
      </div>

      <div className="flex items-center gap-1.5 bg-white px-2 py-1.5 sm:gap-3 sm:px-4" role="group" aria-label="Video controls">
        <button type="button" onClick={toggle} aria-label={playing ? "Pause" : "Play"} className={btn}>
          {playing ? (
            <svg viewBox="0 0 24 24" className="size-5" fill="currentColor" aria-hidden="true"><rect x="6" y="4.5" width="4.2" height="15" rx="1" /><rect x="13.8" y="4.5" width="4.2" height="15" rx="1" /></svg>
          ) : (
            <svg viewBox="0 0 24 24" className="size-5" fill="currentColor" aria-hidden="true"><path d="M7 4.5v15a1 1 0 0 0 1.5.86l12-7.5a1 1 0 0 0 0-1.72l-12-7.5A1 1 0 0 0 7 4.5z" /></svg>
          )}
        </button>

        <span className="w-10 shrink-0 text-right text-xs tabular-nums text-muted sm:w-11 sm:text-sm">{fmt(time)}</span>
        <input
          type="range"
          min={0}
          max={1000}
          step={1}
          value={duration ? Math.round((time / duration) * 1000) : 0}
          onChange={seek}
          aria-label="Seek"
          aria-valuetext={`${fmt(time)} of ${fmt(duration)}`}
          className="video-range min-w-0 flex-1"
          style={{ ["--p" as string]: `${pct}%` }}
        />
        <span className="hidden w-11 shrink-0 text-xs tabular-nums text-muted min-[420px]:block sm:text-sm">{fmt(duration)}</span>

        <button type="button" onClick={toggleMute} aria-label={muted ? "Unmute" : "Mute"} aria-pressed={muted} className={btn}>
          <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5H4z" fill="currentColor" />
            {muted ? <path d="M16 9.5l5 5M21 9.5l-5 5" /> : <path d="M15.5 9a4 4 0 0 1 0 6M18 6.5a8 8 0 0 1 0 11" />}
          </svg>
        </button>
        <button type="button" onClick={toggleFullscreen} aria-label={fullscreen ? "Exit fullscreen" : "Fullscreen"} className={btn}>
          <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            {fullscreen ? <path d="M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5" /> : <path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" />}
          </svg>
        </button>
      </div>
    </div>
  );
}
