/* eslint-disable @next/next/no-img-element -- plain <img>/<video> with hand-made srcsets */
import type React from "react";
import { projects } from "@/lib/content";
import { Label } from "./about";
import { Archive } from "./archive";
import { Film } from "./film";
import { Icon } from "./icon";

/* 03 Projects: the dark room. An index, the film, then one project at a time; on a tall enough
   screen each card sticks and the next one slides over it. */
export function Projects() {
  return (
    <section className="work sheet-top" id="projects" aria-labelledby="work-title" data-chapter="03">
      <div className="wrap">
        <Label n="03">Selected Work</Label>
        <h2 className="title" id="work-title" data-split="">Featured Projects</h2>

        <div className="opener">
          <ol className="toc" role="list">
            {projects.map((p) => (
              <li key={p.id} data-rise="">
                <a className="toc__row" href={`#project-${p.id}`}>
                  <span className="toc__n micro">{p.n}</span>
                  <span className="toc__name">{p.name}</span>
                  <span className="toc__type micro">{p.type}</span>
                  <span className="toc__year micro">{p.year}</span>
                </a>
              </li>
            ))}
          </ol>
          <Film />
        </div>

        <ol className="pstack" role="list">
          {projects.map((p, i) => (
            <li className="pcard" id={`project-${p.id}`} key={p.id} style={{ "--i": i } as React.CSSProperties}>
              <article className="pcard__inner" data-pcard="">
                <header className="pcard__bar micro">
                  <span className="pcard__idx">{p.n}</span>
                  <span>{p.type}</span>
                  <span className="pcard__gap" />
                  <span>{p.year}</span>
                  <span className="pcard__at">{p.at}</span>
                </header>
                <button
                  className="pcard__media"
                  type="button"
                  aria-haspopup="dialog"
                  aria-controls={`case-${p.id}`}
                  data-open-case={p.id}
                >
                  <img
                    className="pcard__img"
                    src={p.img.src}
                    srcSet={p.img.srcSet}
                    sizes="(min-width: 900px) 60vw, 100vw"
                    width={p.img.width}
                    height={p.img.height}
                    alt={p.name}
                    loading="lazy"
                    decoding="async"
                  />
                  <span className="pcard__open micro" aria-hidden="true">
                    Open case
                    <Icon name="plus" />
                  </span>
                  <span className="sr-only">Open case study: {p.name}</span>
                </button>
                <div className="pcard__text">
                  <h3 className="pcard__title">{p.name}</h3>
                  <div className="pcard__body">
                    <p className="pcard__desc">{p.desc}</p>
                    <ul className="tags micro" role="list">
                      {p.tags.map((t) => (
                        <li key={t}>{t}</li>
                      ))}
                    </ul>
                    <div className="pcard__actions">
                      <button
                        className="btn btn--solid"
                        type="button"
                        aria-haspopup="dialog"
                        aria-controls={`case-${p.id}`}
                        data-open-case={p.id}
                      >
                        <span>Case study</span>
                        <Icon name="plus" />
                      </button>
                      <a className="pcard__live" href={p.live.href} target="_blank" rel="noopener noreferrer">
                        {p.live.label}
                        <Icon name="arrow-ur" />
                      </a>
                    </div>
                  </div>
                </div>
              </article>
            </li>
          ))}
        </ol>

        <Archive />
      </div>
    </section>
  );
}
