"use client";

import { useEffect, useRef } from "react";

/** Progressive motion across the marketing pages. Content stays readable without JS. */
const targets = [
  ".corp-section-title",
  ".corp-thesis",
  ".corp-card",
  ".corp-image-card",
  ".corp-project-card",
  ".corp-project-details",
  ".corp-facts-grid > div",
  ".corp-row > *",
  ".corp-section .corp-wrap > .grid > *",
  ".corp-contact-form",
  ".corp-pills",
  ".corp-cta .corp-wrap",
].join(",");

export function PublicMotion() {
  const progress = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const bar = progress.current;
    const page = bar?.closest<HTMLElement>(".corp-page");
    if (!bar || !page) return;

    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    let cleanup = () => {};
    const start = () => {
      cleanup();
      if (preference.matches) return;
      let frame = 0;
      let observer: IntersectionObserver | undefined;
      let mutation: MutationObserver | undefined;

      const updateProgress = () => {
        frame = 0;
        const height = document.documentElement.scrollHeight - window.innerHeight;
        const ratio = height > 0 ? Math.max(0, Math.min(1, window.scrollY / height)) : 0;
        bar.style.transform = `scaleX(${ratio})`;
      };
      const queueProgress = () => {
        if (!frame) frame = window.requestAnimationFrame(updateProgress);
      };
      const seen = new WeakSet<HTMLElement>();
      if ("IntersectionObserver" in window) {
        observer = new IntersectionObserver(entries => {
          for (const entry of entries) {
            if (!entry.isIntersecting) continue;
            const element = entry.target as HTMLElement;
            element.dataset.corpMotion = "revealed";
            observer?.unobserve(element);
          }
        }, { threshold: 0.08, rootMargin: "0px 0px -24px 0px" });

        const discover = () => {
          for (const element of page.querySelectorAll<HTMLElement>(targets)) {
            // Avoid stacking two entry animations on nested content or animated heroes.
            if (seen.has(element) || element.closest(".corp-hero") || element.parentElement?.closest(targets)) continue;
            seen.add(element);
            const siblings = [...(element.parentElement?.children ?? [])];
            element.dataset.corpMotionStep = String(Math.min(siblings.indexOf(element) % 4, 3));
            observer?.observe(element);
          }
        };
        discover();
        mutation = new MutationObserver(() => { discover(); queueProgress(); });
        mutation.observe(page, { childList: true, subtree: true });
      }
      window.addEventListener("scroll", queueProgress, { passive: true });
      window.addEventListener("resize", queueProgress);
      const resize = typeof ResizeObserver !== "undefined" ? new ResizeObserver(queueProgress) : undefined;
      resize?.observe(page);
      queueProgress();
      cleanup = () => {
        observer?.disconnect();
        mutation?.disconnect();
        resize?.disconnect();
        window.removeEventListener("scroll", queueProgress);
        window.removeEventListener("resize", queueProgress);
        window.cancelAnimationFrame(frame);
        page.querySelectorAll<HTMLElement>("[data-corp-motion], [data-corp-motion-step]").forEach(el => {
          delete el.dataset.corpMotion;
          delete el.dataset.corpMotionStep;
        });
        bar.style.transform = "scaleX(0)";
        cleanup = () => {};
      };
    };
    start();
    preference.addEventListener("change", start);
    return () => {
      preference.removeEventListener("change", start);
      cleanup();
    };
  }, []);

  return <div ref={progress} className="corp-scroll-progress" aria-hidden="true" />;
}
