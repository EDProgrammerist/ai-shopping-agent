"use client";

import { useEffect } from "react";

const visibilityThreshold = 0.15;

/**
 * Reveal content once and load decorative videos only when they can play in view.
 */
export function RevealOnScroll() {
  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const visibleVideos = new Set<HTMLVideoElement>();

    const syncVideo = (video: HTMLVideoElement) => {
      if (reducedMotion.matches || document.hidden || !visibleVideos.has(video)) {
        video.pause();
        return;
      }

      const source = video.dataset.src;
      if (!source) return;
      if (!video.hasAttribute("src")) video.src = source;
      if (!video.paused) return;

      void video.play()
        .then(() => {
          if (!video.paused) video.dataset.playing = "";
        })
        .catch(() => undefined);
    };

    const syncVisibleVideos = () => visibleVideos.forEach(syncVideo);
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const el = entry.target;

          if (el instanceof HTMLVideoElement) {
            if (entry.intersectionRatio >= visibilityThreshold) visibleVideos.add(el);
            else visibleVideos.delete(el);
            syncVideo(el);
          } else if (entry.isIntersecting) {
            el.setAttribute("data-shown", "");
            observer.unobserve(el);
          }
        }
      },
      { threshold: visibilityThreshold, rootMargin: "0px 0px -60px 0px" },
    );

    document.querySelectorAll("[data-reveal], video[data-src]").forEach((el) => observer.observe(el));
    reducedMotion.addEventListener("change", syncVisibleVideos);
    document.addEventListener("visibilitychange", syncVisibleVideos);

    return () => {
      observer.disconnect();
      reducedMotion.removeEventListener("change", syncVisibleVideos);
      document.removeEventListener("visibilitychange", syncVisibleVideos);
      visibleVideos.forEach((video) => video.pause());
    };
  }, []);

  return null;
}
