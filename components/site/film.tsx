/* eslint-disable @next/next/no-img-element -- the still is an ordinary lazy image */
"use client";

import { useEffect, useRef, useState } from "react";
import { Icon } from "./icon";

/* The film. The still is a lazy image; the video is only fetched once the figure is near the
   screen, plays while it is on screen, and can be paused. With reduced motion, or data saver,
   it stays a still until asked to play. */
export function Film() {
  const fig = useRef<HTMLElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const [load, setLoad] = useState(false);
  const [playing, setPlaying] = useState(false);
  const wanted = useRef(true);

  useEffect(() => {
    const el = fig.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const conn = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    if (reduce || conn?.saveData) wanted.current = false;

    const io = new IntersectionObserver(
      ([entry]) => {
        const v = video.current;
        if (entry.isIntersecting) {
          if (wanted.current) {
            setLoad(true);
            v?.play().catch(() => {});
          }
        } else v?.pause();
      },
      { rootMargin: "200px 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  /* the sources are only mounted once wanted, so start it when they arrive */
  useEffect(() => {
    if (load && wanted.current) {
      video.current?.load();
      video.current?.play().catch(() => {});
    }
  }, [load]);

  const toggle = () => {
    const v = video.current;
    if (!v) return;
    if (playing) {
      wanted.current = false;
      v.pause();
    } else {
      wanted.current = true;
      if (!load) setLoad(true);
      else v.play().catch(() => {});
    }
  };

  return (
    <figure className="film" ref={fig} data-rise="">
      <img
        className="film__poster"
        src="/assets/film/rose-garden-poster-900.webp"
        srcSet="/assets/film/rose-garden-poster-480.webp 480w, /assets/film/rose-garden-poster-900.webp 900w"
        sizes="(min-width: 900px) 34vw, 92vw"
        width="900"
        height="1204"
        alt=""
        loading="lazy"
        decoding="async"
      />
      <video
        className="film__video"
        ref={video}
        muted
        loop
        playsInline
        preload="none"
        tabIndex={-1}
        aria-hidden="true"
        data-on={playing ? "" : undefined}
        onPlaying={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
      >
        {load && (
          <>
            <source src="/assets/film/rose-garden-720.webm" type="video/webm" />
            <source src="/assets/film/rose-garden-720.mp4" type="video/mp4" />
          </>
        )}
      </video>
      <figcaption className="film__cap">
        <span className="film__idx micro">01</span>
        <h3 className="film__title">Projects</h3>
      </figcaption>
      <button className="round-btn film__toggle" type="button" onClick={toggle}>
        <Icon name={playing ? "pause" : "play"} />
        <span className="sr-only">{playing ? "Pause film" : "Play film"}</span>
      </button>
    </figure>
  );
}
