/* eslint-disable @next/next/no-img-element -- plain <img> with hand-made srcsets */
"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type React from "react";
import { flushSync } from "react-dom";
import gsap from "gsap";
import { Icon } from "./icon";

/* The resume, read on the page itself. Any link carrying data-open-resume opens it (the link
   keeps its href to the PDF, so it still works without script and with a modified click).
   An envelope rides up, its flap lifts, and the page is drawn out and grows into a sheet that
   can be scrolled and zoomed. Under prefers-reduced-motion the sheet is simply shown.
   The page is an image of resume.pdf (public/assets/resume): phones do not show PDFs inline. */

const FULL = 860; // the sheet's widest, in px (matches .letter__sheet)

export function Letter() {
  const dialog = useRef<HTMLDialogElement>(null);
  const scroll = useRef<HTMLDivElement>(null);
  const sheet = useRef<HTMLDivElement>(null);
  const tl = useRef<gsap.core.Timeline | null>(null);
  const state = useRef<"closed" | "opening" | "open" | "closing">("closed");
  const [zoom, setZoom] = useState(false);
  const [saved, setSaved] = useState(false);

  /* everything the timelines touch, so it can all be handed back to the stylesheet */
  const parts = useCallback(() => {
    const d = dialog.current!;
    return {
      shade: d.querySelector(".letter__shade")!,
      env: Array.from(d.querySelectorAll(".env")),
      back: d.querySelector(".env--back")!,
      flap: d.querySelector(".env--flap")!,
      lid: d.querySelector(".env__lid")!,
      face: d.querySelector(".env__lid i")!,
      seal: d.querySelector(".env__seal")!,
      ui: Array.from(d.querySelectorAll(".letter__close, .letter__bar")),
    };
  }, []);

  const settle = useCallback(() => {
    const d = dialog.current;
    if (!d) return;
    const p = parts();
    tl.current?.kill();
    tl.current = null;
    gsap.set([sheet.current, p.shade, p.lid, p.face, p.seal, ...p.env, ...p.ui], { clearProps: "all" });
    d.removeAttribute("data-anim");
  }, [parts]);

  const open = useCallback(() => {
    const d = dialog.current;
    const page = sheet.current;
    if (!d || !page || d.open) return;
    setZoom(false);
    d.showModal();
    scroll.current?.scrollTo(0, 0);
    state.current = "open";
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    state.current = "opening";
    d.setAttribute("data-anim", "");
    const p = parts();
    const s = page.getBoundingClientRect();
    const e = p.back.getBoundingClientRect();
    /* where the page sits while it is inside the envelope */
    const scale = Math.min((e.width * 0.88) / s.width, (e.height * 0.9) / s.height);
    const x = e.left + e.width / 2 - (s.left + s.width / 2);
    const y = e.top + e.height * 0.05 - s.top;
    const drop = window.innerHeight - e.top + 40; // far enough to be off the foot of the screen

    tl.current = gsap
      .timeline({
        onComplete: () => {
          settle();
          state.current = "open";
        },
      })
      .fromTo(p.shade, { opacity: 0 }, { opacity: 1, duration: 0.5, ease: "power1.out" }, 0)
      .fromTo(p.env, { y: drop }, { y: 0, duration: 0.8, ease: "expo.out" }, 0)
      .fromTo(
        page,
        { x, y: y + drop, scale, transformOrigin: "50% 0%" },
        { y, duration: 0.8, ease: "expo.out" },
        0,
      )
      .fromTo(
        p.lid,
        { rotationX: 0, transformOrigin: "50% 0%" },
        { rotationX: 180, duration: 0.6, ease: "power2.inOut" },
        0.45,
      )
      /* past upright the flap shows its inside and falls behind the page */
      .set(p.flap, { zIndex: 1 }, 0.75)
      .set(p.face, { backgroundColor: "#a9a597" }, 0.75)
      .set(p.seal, { visibility: "hidden" }, 0.75)
      .set(p.lid, { filter: "none" }, 0.75)
      .to(page, { y: y - e.height * 0.55, duration: 0.6, ease: "power2.inOut" }, 0.9)
      .to(p.env, { y: drop, duration: 0.5, ease: "power2.in" }, 1.4)
      .to(page, { x: 0, y: 0, scale: 1, duration: 0.9, ease: "power3.inOut" }, 1.42)
      .fromTo(p.ui, { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.5, ease: "power2.out" }, 1.95);
  }, [parts, settle]);

  const close = useCallback(() => {
    const d = dialog.current;
    if (!d?.open || state.current === "closing") return;
    tl.current?.kill();
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      d.close();
      return;
    }
    state.current = "closing";
    const p = parts();
    tl.current = gsap
      .timeline({ onComplete: () => d.close() })
      .to([sheet.current, ...p.env, ...p.ui], { opacity: 0, duration: 0.28, ease: "power1.in" }, 0)
      .to(sheet.current, { y: "+=28", duration: 0.28, ease: "power2.in" }, 0)
      .to(p.shade, { opacity: 0, duration: 0.36, ease: "power1.inOut" }, 0);
  }, [parts]);

  useEffect(() => {
    const timers: ReturnType<typeof setTimeout>[] = [];
    const onClick = (e: MouseEvent) => {
      /* a download link shows the file going and then landed; the browser does the download itself */
      const dl = (e.target as Element).closest?.<HTMLElement>("a[data-download]");
      if (dl) {
        if (dl.dataset.dl) return;
        dl.dataset.dl = "going";
        setSaved(false);
        timers.push(
          setTimeout(() => {
            dl.dataset.dl = "done";
            setSaved(true);
          }, 1100),
          setTimeout(() => {
            delete dl.dataset.dl;
            setSaved(false);
          }, 3400),
        );
        return;
      }
      const el = (e.target as Element).closest?.("[data-open-resume]");
      if (!el || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      e.preventDefault();
      open();
    };
    document.addEventListener("click", onClick);
    return () => {
      document.removeEventListener("click", onClick);
      timers.forEach(clearTimeout);
      tl.current?.kill();
    };
  }, [open]);

  /* a tap on the page zooms to the point tapped, where the screen is narrower than the sheet */
  const toggleZoom = (e?: React.MouseEvent) => {
    const page = sheet.current;
    const box = scroll.current;
    if (!page || !box || state.current !== "open") return;
    if (!zoom && page.offsetWidth >= FULL) return;
    const before = page.getBoundingClientRect();
    const cx = e?.clientX ?? window.innerWidth / 2;
    const cy = e?.clientY ?? window.innerHeight / 2;
    const rx = (cx - before.left) / before.width;
    const ry = (cy - before.top) / before.height;
    flushSync(() => setZoom(!zoom));
    const after = page.getBoundingClientRect();
    box.scrollBy(after.left + rx * after.width - cx, after.top + ry * after.height - cy);
  };

  return (
    <>
    <p className="sr-only" role="status">{saved ? "Resume downloaded." : ""}</p>
    <dialog
      className="letter"
      id="resume-letter"
      ref={dialog}
      aria-label="Resume"
      data-zoom={zoom ? "" : undefined}
      onCancel={(e) => {
        e.preventDefault();
        close();
      }}
      onClose={() => {
        settle();
        state.current = "closed";
      }}
      onClick={() => {
        /* a tap while the envelope is opening skips to the page */
        if (state.current === "opening") tl.current?.progress(1);
      }}
    >
      <div className="letter__shade" aria-hidden="true" />
      <button className="round-btn letter__close" type="button" onClick={close}>
        <Icon name="x" />
        <span className="sr-only">Close resume</span>
      </button>

      <div className="env env--back" aria-hidden="true" />
      <div
        className="letter__scroll"
        ref={scroll}
        data-lenis-prevent=""
        onClick={(e) => {
          if (e.target === e.currentTarget && state.current === "open") close();
        }}
      >
        <div className="letter__sheet" ref={sheet} onClick={toggleZoom}>
          <img
            src="/assets/resume/faris-resume-900.webp"
            srcSet="/assets/resume/faris-resume-900.webp 900w, /assets/resume/faris-resume-1800.webp 1800w"
            sizes={zoom ? `${FULL}px` : `(min-width: 884px) ${FULL}px, calc(100vw - 24px)`}
            width={1800}
            height={2329}
            alt="Resume of Faris Rahman, Full-Stack Developer: summary, technical skills, experience, projects and education on one page. The PDF below has the same content as text."
            decoding="async"
            draggable={false}
          />
        </div>
      </div>
      <div className="env env--front" aria-hidden="true">
        <p className="micro">Curriculum Vitae</p>
        <p className="env__name">Faris</p>
      </div>
      <div className="env env--flap" aria-hidden="true">
        <div className="env__lid">
          <i />
          <span className="env__seal">F</span>
        </div>
      </div>

      <div className="letter__bar">
        <button className="btn btn--solid letter__zoom" type="button" aria-pressed={zoom} onClick={() => toggleZoom()}>
          <Icon name={zoom ? "x" : "plus"} />
          <span>{zoom ? "Fit" : "Zoom"}</span>
        </button>
        <a className="btn btn--accent dl" href="/resume.pdf" download="Faris-Full-Stack-Developer.pdf" data-download="">
          <span className="dl__icon"><Icon name="download" /><Icon name="check" /></span>
          <span className="dl__text"><span>Download PDF</span><span aria-hidden="true">Downloaded</span></span>
        </a>
      </div>
    </dialog>
    </>
  );
}
