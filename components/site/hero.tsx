/* eslint-disable @next/next/no-img-element -- the cut-out portrait is served as authored */
import type React from "react";
import { socials } from "@/lib/content";
import { Icon } from "./icon";

/* The opening poster: the name set as wide as the screen, with him standing in front of it.
   It stays put (position: sticky, inside the page's .stage) while the introduction and
   About slide up over it. */
export function Hero() {
  return (
    <>
      <header className="poster" id="top" aria-labelledby="hero-title" data-poster="">
        <p className="poster__cap poster__cap--a micro">Faris — Portfolio</p>
        <p className="poster__cap poster__cap--b micro">({new Date().getFullYear()})</p>

        <h1 className="sr-only" id="hero-title">Faris</h1>
        <p className="poster__name" aria-hidden="true" data-stretch="out">
          {"FARIS".split("").map((ch, i) => (
            <span className="poster__ch" key={i} style={{ "--n": i } as React.CSSProperties}>
              {ch}
            </span>
          ))}
        </p>

        <div className="poster__figure" data-poster-figure="">
          <img
            className="poster__img"
            src="/assets/portrait/faris-1086.webp"
            srcSet="/assets/portrait/faris-720.webp 720w, /assets/portrait/faris-1086.webp 1086w"
            sizes="(min-width: 900px) 62vh, 100vw"
            width="1086"
            height="1448"
            alt="Faris, standing in a black suit and white shirt"
            fetchPriority="high"
            decoding="async"
          />
        </div>

        <p className="poster__role micro">
          Full Stack
          <br />
          Creative Developer
        </p>
        <a className="poster__scroll micro" href="#intro">
          Scroll
          <Icon name="arrow-down" />
        </a>
      </header>

      <div className="intro sheet-top" id="intro">
        <div className="wrap intro__in">
          <p className="intro__note" data-rise="">
            I&apos;m Faris, a Full Stack Creative Developer crafting digital experiences with a focus on motion, aesthetic precision, and performant code.
          </p>
          <div className="intro__actions" data-rise="">
            <a className="btn btn--solid" href="#projects">
              <span>View Projects</span>
              <Icon name="arrow-down" />
            </a>
            <a className="btn btn--line" href="/resume.pdf" target="_blank" rel="noopener noreferrer">
              <Icon name="download" />
              <span>Resume</span>
            </a>
          </div>
          <ul className="intro__social micro" role="list" data-rise="">
            {socials.map((s) => (
              <li key={s.label}>
                <a href={s.href} target="_blank" rel="noopener noreferrer">
                  {s.label}
                  <Icon name="arrow-ur" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </>
  );
}
