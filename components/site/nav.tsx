"use client";

import { useEffect, useRef, useState } from "react";
import { chapters, contact, socials } from "@/lib/content";

/* Navigation lives in a bar at the foot of the screen, under the thumb: home, where you are,
   and the index. On wide screens it also carries the section links and the time in Dubai. */
export function Nav() {
  const menu = useRef<HTMLDialogElement>(null);
  const [current, setCurrent] = useState<string>("");
  const [time, setTime] = useState("--:--");

  /* which chapter is under the middle of the screen */
  useEffect(() => {
    const els = chapters.map((c) => document.getElementById(c.id)).filter((el): el is HTMLElement => !!el);
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setCurrent(e.target.id);
      },
      { rootMargin: "-50% 0px -50% 0px" },
    );
    els.forEach((el) => io.observe(el));
    const onScroll = () => {
      if (window.scrollY < window.innerHeight * 0.5) setCurrent("");
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  useEffect(() => {
    const fmt = new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: contact.timeZone });
    const tick = () => setTime(fmt.format(new Date()));
    tick();
    const t = setInterval(tick, 15000);
    return () => clearInterval(t);
  }, []);

  const here = chapters.find((c) => c.id === current);
  const close = () => menu.current?.close();

  return (
    <>
      <nav className="dock" aria-label="Sections">
        <a className="dock__home" href="#top" aria-label="Faris, back to top">
          Faris
        </a>
        <ol className="dock__index" role="list">
          {chapters.map((c) => (
            <li key={c.id}>
              <a href={`#${c.id}`} aria-current={c.id === current ? "true" : undefined}>
                <span className="dock__n">{c.n}</span>
                <span className="dock__t">{c.name}</span>
              </a>
            </li>
          ))}
        </ol>
        <span className="dock__here micro" aria-hidden="true" key={here?.id ?? "top"}>
          <span className="dock__n">{here ? here.n : "00"}</span>
          {here ? here.name : "Portfolio"}
        </span>
        <span className="dock__time micro" aria-hidden="true">
          <span>Dubai, UAE</span>
          <span>{time}</span>
        </span>
        <button className="dock__cta" type="button" data-open-hello="">
          Say Hello
        </button>
        <button
          className="dock__menu"
          type="button"
          aria-haspopup="dialog"
          aria-controls="menu"
          onClick={() => menu.current?.showModal()}
        >
          <span>Index</span>
          <i aria-hidden="true" />
        </button>
        <span className="dock__progress" aria-hidden="true">
          <i data-progress="" />
        </span>
      </nav>

      <dialog className="menu" id="menu" ref={menu} aria-label="Index" data-lenis-prevent="">
        <div className="menu__bar">
          <span className="menu__name">Faris</span>
          <span className="menu__time micro">Dubai, UAE · {time}</span>
        </div>
        <nav className="menu__links" aria-label="Sections">
          {chapters.map((c) => (
            <a href={`#${c.id}`} key={c.id} onClick={close} aria-current={c.id === current ? "true" : undefined}>
              <i className="micro">{c.n}</i>
              <span>{c.name}</span>
            </a>
          ))}
        </nav>
        <ul className="menu__social micro" role="list">
          {socials.map((s) => (
            <li key={s.label}>
              <a href={s.href} target="_blank" rel="noopener noreferrer">
                {s.label}
              </a>
            </li>
          ))}
        </ul>
        <button className="menu__close" type="button" onClick={close}>
          Close
        </button>
      </dialog>
    </>
  );
}
