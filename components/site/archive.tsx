"use client";

import { useMemo, useState } from "react";
import { archive } from "@/lib/content";
import { Icon } from "./icon";

/* The full list of projects: collapsed behind a toggle, searchable once open */
export function Archive() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");

  const rows = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return archive;
    return archive.filter((r) =>
      [r.year, r.name, r.at, r.label, ...r.with].some((v) => v.toLowerCase().includes(q)),
    );
  }, [query]);

  return (
    <>
      <button
        className="archive-toggle"
        type="button"
        aria-expanded={open}
        aria-controls="archive"
        onClick={() => setOpen((v) => !v)}
      >
        <span className="archive-toggle__count micro">
          <b>{archive.length}</b> projects, 2021 to 2026
        </span>
        <span className="archive-toggle__label">{open ? "Close Project Archive" : "View Full Project Archive"}</span>
        <Icon name="plus" />
      </button>

      <div className="archive" id="archive" data-open={open ? "" : undefined} inert={!open}>
        <div className="archive__clip">
          <div className="archive__inner">
            <header className="archive__head">
              <div>
                <h3 className="archive__title">Project Archive</h3>
                <p className="archive__sub">A complete list of things I’ve worked on.</p>
              </div>
              <label className="search">
                <Icon name="search" />
                <span className="sr-only">Search projects</span>
                <input
                  type="search"
                  placeholder="Search projects..."
                  autoComplete="off"
                  spellCheck={false}
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                />
              </label>
            </header>

            <ul className="alist" role="list">
              {rows.map((r) => (
                <li className="arow" key={r.name}>
                  <span className="arow__year micro">{r.year}</span>
                  <span className="arow__name">{r.name}</span>
                  <span className="arow__at micro">{r.at}</span>
                  <ul className="arow__with micro" role="list">
                    {r.with.map((w) => (
                      <li key={w}>{w}</li>
                    ))}
                  </ul>
                  <a
                    className="arow__link"
                    href={r.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${r.repo ? "GitHub repository" : "Live demo"}: ${r.name}`}
                  >
                    <span>{r.label}</span>
                    <Icon name={r.repo ? "github" : "arrow-ur"} />
                  </a>
                </li>
              ))}
            </ul>
            {rows.length === 0 && (
              <p className="archive__empty" role="status">
                No projects found matching &quot;{query}&quot;
              </p>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
