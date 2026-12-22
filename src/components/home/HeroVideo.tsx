"use client";

import { useTranslator } from "@/components/i18n/LocaleProvider";
import { useEffect, useRef, useState } from "react";
import { isMotionStopped } from "@/lib/motion";

const version = "?v=7";
const poster = `/hero-video/wide.webp${version}`;

/**
 * The film behind the headline: silent, looping, and decorative. It starts
 * only when the visitor's settings allow motion; the poster stays otherwise.
 */
export function HeroVideo() {
  const t = useTranslator();
  const ref = useRef<HTMLVideoElement>(null);
  const [paused, setPaused] = useState(false);
  const [ready, setReady] = useState(false);
  const [allowed, setAllowed] = useState(false);
  const stoppedByVisitor = useRef(false);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const portrait = window.matchMedia("(max-aspect-ratio: 1/1)");
    const controller = new AbortController();
    const options = { signal: controller.signal };
    const saveData =
      (navigator as Navigator & { connection?: { saveData?: boolean } })
        .connection?.saveData === true;
    let visible = true;
    let loaded = "";

    function source() {
      if (portrait.matches) return "/hero-video/tall.mp4";
      const pixels = window.innerWidth * window.devicePixelRatio;
      const sharp = video!.canPlayType('video/mp4; codecs="hvc1.1.6.L150.B0"');
      return pixels > 2000 && sharp === "probably"
        ? "/hero-video/wide-1440.mp4"
        : "/hero-video/wide-1080.mp4";
    }

    function sync() {
      const play = !isMotionStopped() && !saveData;
      setAllowed(play);
      if (!play) {
        video!.pause();
        setReady(false);
        return;
      }
      const next = source();
      if (next !== loaded) {
        loaded = next;
        setReady(false);
        video!.src = next + version;
      }
      if (visible && !stoppedByVisitor.current)
        video!.play().catch(() => {
          // Autoplay refused (battery saver): the poster and button remain.
          setPaused(true);
        });
      else video!.pause();
    }

    video.addEventListener(
      "error",
      () => {
        // The sharper file did not play here: fall back to the common format.
        if (!loaded.endsWith("wide-1440.mp4")) return;
        loaded = "/hero-video/wide-1080.mp4";
        video.src = loaded + version;
        video.play().catch(() => setPaused(true));
      },
      options,
    );
    // Off screen it rests, so it costs nothing while reading the page.
    const inView = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    inView.observe(video);
    // The header is light over the film and returns to white below it.
    const root = document.documentElement;
    const underHeader = new IntersectionObserver(
      ([entry]) =>
        root.toggleAttribute("data-hero-past", !entry.isIntersecting),
      { rootMargin: "-60px 0px 0px" },
    );
    const hero = video.closest(".heroScene");
    if (hero) underHeader.observe(hero);
    portrait.addEventListener("change", sync, options);
    reduced.addEventListener("change", sync, options);
    return () => {
      controller.abort();
      inView.disconnect();
      underHeader.disconnect();
      root.removeAttribute("data-hero-past");
      video.pause();
    };
  }, []);

  function toggle() {
    const video = ref.current;
    if (!video) return;
    stoppedByVisitor.current = !video.paused;
    if (video.paused) {
      setPaused(false);
      video.play().catch(() => setPaused(true));
    } else {
      video.pause();
      setPaused(true);
    }
  }

  return (
    <>
      <picture className="heroPoster">
        <source
          media="(max-aspect-ratio: 1/1)"
          srcSet={`/hero-video/tall.webp${version}`}
        />
        <img src={poster} alt="" fetchPriority="high" />
      </picture>
      <video
        ref={ref}
        className="heroVideo"
        data-ready={ready}
        onPlaying={() => setReady(true)}
        muted
        loop
        playsInline
        preload="none"
        aria-hidden="true"
        tabIndex={-1}
      />
      <div className="heroShade" aria-hidden="true" />
      {allowed && (
        <button
          type="button"
          className="heroPause"
          onClick={toggle}
          aria-label={t(paused ? "Play the video" : "Pause the video")}
        >
          <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true">
            <path
              fill="currentColor"
              d={paused ? "M4 2.5v11l9-5.5z" : "M4 3h3v10H4zM9 3h3v10H9z"}
            />
          </svg>
        </button>
      )}
    </>
  );
}
