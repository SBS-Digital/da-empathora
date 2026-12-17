"use client";

import { useEffect, useRef, useState } from "react";

// Silent, looping portrait video that plays only while at least half of it is on screen.
// With reduced motion it waits for the visitor to press play.
export function GiveawayVideo({ src, poster, label }: { src: string; poster: string; label: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const userPaused = useRef(false);
  const reduced = useRef(false);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    reduced.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const onPlay = () => setPlaying(true);
    const onPause = () => setPlaying(false);
    v.addEventListener("play", onPlay);
    v.addEventListener("pause", onPause);

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && entry.intersectionRatio >= 0.5) {
          if (!reduced.current && !userPaused.current) {
            if (v.preload !== "auto") v.preload = "auto";
            v.play().catch(() => {});
          }
        } else if (!v.paused) {
          v.pause();
        }
      },
      { threshold: [0, 0.5] },
    );
    io.observe(v);
    return () => {
      io.disconnect();
      v.removeEventListener("play", onPlay);
      v.removeEventListener("pause", onPause);
    };
  }, []);

  function toggle() {
    const v = ref.current;
    if (!v) return;
    if (v.paused) {
      userPaused.current = false;
      v.play().catch(() => {});
    } else {
      userPaused.current = true;
      v.pause();
    }
  }

  return (
    <div className="relative aspect-[9/16] w-full overflow-hidden rounded-[1.5rem] bg-burgundy-900 ring-1 ring-gold-500/50 ring-offset-8 ring-offset-ivory">
      <video
        ref={ref}
        className="h-full w-full object-cover"
        src={src}
        poster={poster}
        muted
        loop
        playsInline
        preload="none"
        disablePictureInPicture
        aria-label={label}
      />
      <button
        type="button"
        onClick={toggle}
        className="absolute bottom-4 right-4 flex h-12 w-12 items-center justify-center rounded-full bg-ivory/90 text-burgundy-800 shadow-lg transition hover:bg-ivory"
        aria-label={playing ? "Pause video" : "Play video"}
      >
        {playing ? (
          <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden="true">
            <path d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z" />
          </svg>
        ) : (
          <svg viewBox="0 0 24 24" className="ml-0.5 h-5 w-5" fill="currentColor" aria-hidden="true">
            <path d="M7 4l13 8-13 8z" />
          </svg>
        )}
      </button>
    </div>
  );
}
