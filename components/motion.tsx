"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

/* All scroll-linked motion, attached to the server-rendered markup by data attributes:

     data-split         a heading: its words rise into place, line by line
     data-scrub-words   a statement: its words come into full ink as it is scrolled through
     data-rise          anything: fades up as it enters
     data-stretch       the name: its width axis follows the scroll ("out" widens as it leaves,
                        "in" condenses until it fits)
     data-pcard         a project card: sinks back as the next one slides over it
     data-count         a number: counts up once, when seen
     data-timeline      the experience line: fills as the list is read
     data-marquee       the band: drifts, and leans with the scroll
     data-progress      the bar in the dock

   Motion is an enhancement. The page is complete and readable without this file, and none of
   it runs for visitors who ask for reduced motion. Only transforms, opacity and one font axis
   are animated, and nothing is pinned by script (stacking uses position: sticky), so it stays
   smooth under a thumb. Smooth wheel scrolling (Lenis) is for mouse and trackpad only; touch
   keeps the phone's own scrolling. */
export function Motion() {
  useEffect(() => {
    const root = document.documentElement;
    const progress = document.querySelector<HTMLElement>("[data-progress]");
    const onProgress = () => {
      const max = root.scrollHeight - window.innerHeight;
      if (progress) progress.style.transform = `scaleX(${max > 0 ? Math.min(1, window.scrollY / max) : 0})`;
    };
    onProgress();
    window.addEventListener("scroll", onProgress, { passive: true });

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return () => window.removeEventListener("scroll", onProgress);
    }

    gsap.registerPlugin(ScrollTrigger);
    ScrollTrigger.config({ ignoreMobileResize: true });

    let lenis: Lenis | null = null;
    const tick = (t: number) => lenis?.raf(t * 1000);
    if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
      lenis = new Lenis({ lerp: 0.11, anchors: true });
      lenis.on("scroll", ScrollTrigger.update);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);
    }
    /* a dialog is open: the page behind it holds still */
    const dialogs = Array.from(document.querySelectorAll("dialog"));
    const mo = new MutationObserver(() => {
      if (dialogs.some((d) => d.open)) lenis?.stop();
      else lenis?.start();
    });
    dialogs.forEach((d) => mo.observe(d, { attributes: true, attributeFilter: ["open"] }));

    const splitWords = (el: HTMLElement, inner: boolean) => {
      const text = el.textContent ?? "";
      el.setAttribute("aria-label", text.trim());
      el.textContent = "";
      const out: HTMLElement[] = [];
      text.trim().split(/\s+/).forEach((word, i, all) => {
        const w = document.createElement("span");
        w.className = "w";
        w.setAttribute("aria-hidden", "true");
        if (inner) {
          const wi = document.createElement("span");
          wi.className = "wi";
          wi.textContent = word;
          w.appendChild(wi);
          out.push(wi);
        } else {
          w.textContent = word;
          out.push(w);
        }
        el.appendChild(w);
        if (i < all.length - 1) el.appendChild(document.createTextNode(" "));
      });
      return out;
    };

    let stick = () => {};
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>("[data-split]").forEach((el) => {
        const words = splitWords(el, true);
        gsap.from(words, {
          yPercent: 105,
          duration: 0.9,
          ease: "expo.out",
          stagger: 0.06,
          scrollTrigger: { trigger: el, start: "top 88%", once: true },
        });
      });

      gsap.utils.toArray<HTMLElement>("[data-scrub-words]").forEach((el) => {
        const words = splitWords(el, false);
        gsap.fromTo(
          words,
          { opacity: 0.14 },
          {
            opacity: 1,
            ease: "none",
            stagger: 0.5,
            scrollTrigger: { trigger: el, start: "top 82%", end: "bottom 45%", scrub: 0.4 },
          },
        );
      });

      ScrollTrigger.batch("[data-rise]", {
        start: "top 92%",
        once: true,
        onEnter: (els) =>
          gsap.fromTo(
            els,
            { y: 28, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.8, ease: "power3.out", stagger: 0.08, overwrite: true },
          ),
      });
      /* only what starts below the fold is hidden first, so nothing on screen blinks */
      gsap.utils.toArray<HTMLElement>("[data-rise]").forEach((el) => {
        if (el.getBoundingClientRect().top > window.innerHeight * 0.92) gsap.set(el, { opacity: 0, y: 28 });
      });

      const poster = document.querySelector<HTMLElement>("[data-poster]");
      if (poster) {
        const st = { trigger: poster, start: "top top", end: () => `+=${window.innerHeight}`, scrub: true };
        gsap.to("[data-stretch='out']", { "--wdth": 125, ease: "none", scrollTrigger: st });
        gsap.to("[data-poster-figure]", { yPercent: -7, scale: 1.06, ease: "none", scrollTrigger: st });
      }
      gsap.utils.toArray<HTMLElement>("[data-stretch='in']").forEach((el) => {
        gsap.fromTo(
          el,
          { "--wdth": 125 },
          { "--wdth": 62, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "bottom bottom", scrub: true } },
        );
      });

      /* Stacking: each card sticks near the top, a little lower than the one before. A card
         taller than the space above the dock sticks higher instead, so its last line is
         always seen before the next card arrives. */
      const cards = gsap.utils.toArray<HTMLElement>("[data-pcard]");
      stick = () => {
        const room = window.innerHeight - (window.innerWidth < 900 ? 86 : 96);
        cards.forEach((card, i) => {
          const top = 14 + i * 10;
          card.parentElement?.style.setProperty("--stick", `${Math.min(top, room - card.offsetHeight)}px`);
        });
      };
      stick();
      ScrollTrigger.addEventListener("refreshInit", stick);
      cards.forEach((card, i) => {
        const nextCard = cards[i + 1]?.parentElement;
        if (!nextCard) return;
        gsap.to(card, {
          scale: 0.94,
          "--dim": 0.62,
          ease: "none",
          scrollTrigger: { trigger: nextCard, start: "top 85%", end: "top 12%", scrub: true },
        });
      });

      gsap.utils.toArray<HTMLElement>("[data-count]").forEach((el) => {
        const to = Number(el.dataset.count);
        const suffix = el.dataset.suffix ?? "";
        const n = { v: 0 };
        gsap.to(n, {
          v: to,
          duration: 1.4,
          ease: "power2.out",
          scrollTrigger: { trigger: el, start: "top 90%", once: true },
          onUpdate: () => {
            el.textContent = Math.round(n.v) + suffix;
          },
        });
      });

      const timeline = document.querySelector<HTMLElement>("[data-timeline]");
      if (timeline) {
        gsap.fromTo(
          "[data-timeline-fill]",
          { scaleY: 0 },
          { scaleY: 1, ease: "none", scrollTrigger: { trigger: timeline, start: "top 70%", end: "bottom 60%", scrub: true } },
        );
      }

      gsap.utils.toArray<HTMLElement>("[data-marquee]").forEach((el) => {
        gsap.to(el.firstElementChild, {
          xPercent: -18,
          ease: "none",
          scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: 0.6 },
        });
      });
    });

    /* fonts and lazy images change heights; measure again once they have settled */
    const refresh = () => ScrollTrigger.refresh();
    document.fonts?.ready.then(refresh);
    window.addEventListener("load", refresh);

    return () => {
      window.removeEventListener("scroll", onProgress);
      window.removeEventListener("load", refresh);
      mo.disconnect();
      ScrollTrigger.removeEventListener("refreshInit", stick);
      gsap.ticker.remove(tick);
      lenis?.destroy();
      ctx.revert();
    };
  }, []);

  return null;
}
