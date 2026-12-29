/* eslint-disable @next/next/no-img-element -- plain <img> with hand-made srcsets */
"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type React from "react";
import { contact, projects } from "@/lib/content";
import { Icon } from "./icon";

/* The page's dialogs: the three case studies and the Say Hello form, plus the toast that
   follows a sent message. They are opened by any element carrying data-open-case="<id>",
   data-open-hello or data-schedule, wherever it sits on the page, so the sections themselves
   stay plain server-rendered markup. All are native <dialog>s: focus is trapped, Escape and
   the phone's back gesture close them. */
export function Dialogs() {
  const cases = useRef<Record<string, HTMLDialogElement | null>>({});
  const hello = useRef<HTMLDialogElement>(null);
  const form = useRef<HTMLFormElement>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState("");
  const [sending, setSending] = useState(false);
  const [toast, setToast] = useState<{ title: string; text: string } | null>(null);

  const openHello = useCallback((message?: string) => {
    const f = form.current;
    if (f && message && !f.message.value) f.message.value = message;
    if (hello.current && !hello.current.open) hello.current.showModal();
  }, []);

  const openCase = useCallback((id: string) => {
    Object.values(cases.current).forEach((d) => d?.open && d.close());
    const d = cases.current[id];
    if (!d) return;
    d.showModal();
    d.querySelector(".case__panel")?.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const el = (e.target as Element).closest?.("[data-open-case], [data-open-hello], [data-schedule]");
      if (!el) return;
      const id = el.getAttribute("data-open-case");
      if (id) openCase(id);
      else if (el.hasAttribute("data-schedule")) {
        if (contact.calendarUrl) window.open(contact.calendarUrl, "_blank", "noopener");
        else openHello("Hi Faris, I'd like to schedule a call. A few times that work for me: ");
      } else openHello();
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, [openCase, openHello]);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 6000);
    return () => clearTimeout(t);
  }, [toast]);

  /* a click on the backdrop (the dialog element itself) closes it */
  const backdrop = (e: React.MouseEvent<HTMLDialogElement>) => {
    if (e.target === e.currentTarget) e.currentTarget.close();
  };

  const validate = (f: HTMLFormElement) => {
    const next: Record<string, string> = {};
    const name = f.name_.value.trim();
    const email = f.email.value.trim();
    const message = f.message.value.trim();
    if (name.length < 2) next.name = "Please enter your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) next.email = "Please enter a valid email address.";
    if (message.length < 10) next.message = "Please write a message of at least 10 characters.";
    return { next, data: { name, email, message } };
  };

  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = e.currentTarget;
    setStatus("");
    const { next, data } = validate(f);
    setErrors(next);
    const first = Object.keys(next)[0];
    if (first) {
      (f.querySelector(`[data-field="${first}"]`) as HTMLElement | null)?.focus();
      return;
    }
    if (f.company.value) {
      // only bots fill the hidden field
      hello.current?.close();
      f.reset();
      return;
    }

    if (contact.formEndpoint) {
      setSending(true);
      try {
        const res = await fetch(contact.formEndpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify(data),
        });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        hello.current?.close();
        f.reset();
        setToast({ title: "Message Sent!", text: "Thanks for reaching out. I'll get back to you soon." });
      } catch {
        setStatus("Your message didn't go through. Check your connection and send it again.");
      } finally {
        setSending(false);
      }
      return;
    }

    const to = contact.email.join("@");
    const subject = `Hello from ${data.name}`;
    const body = `${data.message}\n\n${data.name}\n${data.email}`;
    window.location.href = `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    hello.current?.close();
    f.reset();
    setToast({
      title: "Your email app is opening",
      text: "The message is written and addressed. Press send there to deliver it.",
    });
  };

  return (
    <>
      {projects.map((p, i) => {
        const next = projects[(i + 1) % projects.length];
        return (
          <dialog
            className="case"
            id={`case-${p.id}`}
            key={p.id}
            aria-labelledby={`case-${p.id}-title`}
            ref={(el) => {
              cases.current[p.id] = el;
            }}
            onClick={backdrop}
          >
            <div className="case__panel" data-lenis-prevent="">
              <button className="round-btn case__close" type="button" onClick={() => cases.current[p.id]?.close()}>
                <Icon name="x" />
                <span className="sr-only">Close case study</span>
              </button>
              <div className="case__media">
                <img
                  className="case__img"
                  loading="lazy"
                  src={p.img.src}
                  srcSet={p.img.srcSet}
                  sizes="(min-width: 1100px) 1040px, 100vw"
                  width={p.img.width}
                  height={p.img.height}
                  alt={p.img.alt}
                  decoding="async"
                />
              </div>
              <div className="case__body">
                <div className="case__main">
                  <p className="case__meta micro">
                    <span className="case__idx">{p.n}</span>
                    <span>{p.type}</span>
                  </p>
                  <h2 className="case__title" id={`case-${p.id}-title`}>{p.name}</h2>
                  <p className="case__desc">{p.desc}</p>
                  {p.points.length > 0 && (
                    <ul className="case__points" role="list">
                      {p.points.map((pt) => (
                        <li key={pt}>{pt}</li>
                      ))}
                    </ul>
                  )}
                </div>
                <aside className="case__side">
                  <dl className="case__facts">
                    <div><dt>Year</dt><dd>{p.year}</dd></div>
                    <div><dt>Made at</dt><dd>{p.at}</dd></div>
                    <div>
                      <dt>Built with</dt>
                      <dd>
                        <ul className="tags micro" role="list">
                          {p.caseTags.map((t) => (
                            <li key={t}>{t}</li>
                          ))}
                        </ul>
                      </dd>
                    </div>
                    {p.also && (
                      <div>
                        <dt>Also in the archive</dt>
                        <dd>
                          <a className="link" href={p.also.href} target="_blank" rel="noopener noreferrer">
                            {p.also.label}
                          </a>
                          , {p.also.year}
                        </dd>
                      </div>
                    )}
                  </dl>
                  <a className="btn btn--solid" href={p.live.href} target="_blank" rel="noopener noreferrer">
                    <span>Live demo</span>
                    <Icon name="arrow-ur" />
                  </a>
                </aside>
              </div>
              <button className="case__next" type="button" onClick={() => openCase(next.id)}>
                <span className="case__next-label micro">Next project</span>
                <span className="case__next-name">{next.name}</span>
                <Icon name="arrow-right" />
              </button>
            </div>
          </dialog>
        );
      })}

      <dialog
        className="hello"
        id="hello"
        ref={hello}
        aria-labelledby="hello-title"
        aria-describedby="hello-desc"
        onClick={backdrop}
      >
        <form className="hello__form" noValidate ref={form} onSubmit={submit} data-lenis-prevent="">
          <button className="round-btn hello__close" type="button" onClick={() => hello.current?.close()}>
            <Icon name="x" />
            <span className="sr-only">Close</span>
          </button>
          <header className="hello__head">
            <h2 className="hello__title" id="hello-title">Say Hello</h2>
            <p className="hello__desc" id="hello-desc">
              Have a project in mind? Fill out the form below to send me a message directly.
            </p>
          </header>
          <div className="hello__pair">
            <div className="field">
              <label htmlFor="f-name">Name</label>
              <input
                id="f-name"
                name="name_"
                data-field="name"
                type="text"
                placeholder="John Doe"
                autoComplete="name"
                required
                aria-invalid={errors.name ? true : undefined}
                aria-describedby="e-name"
              />
              <p className="field__error" id="e-name" aria-live="polite">{errors.name}</p>
            </div>
            <div className="field">
              <label htmlFor="f-email">Email</label>
              <input
                id="f-email"
                name="email"
                data-field="email"
                type="email"
                placeholder="john@example.com"
                autoComplete="email"
                inputMode="email"
                required
                aria-invalid={errors.email ? true : undefined}
                aria-describedby="e-email"
              />
              <p className="field__error" id="e-email" aria-live="polite">{errors.email}</p>
            </div>
          </div>
          <div className="field">
            <label htmlFor="f-message">Message</label>
            <textarea
              id="f-message"
              name="message"
              data-field="message"
              rows={4}
              placeholder="Tell me about your project..."
              required
              aria-invalid={errors.message ? true : undefined}
              aria-describedby="e-message"
            />
            <p className="field__error" id="e-message" aria-live="polite">{errors.message}</p>
          </div>
          <div className="field field--trap" aria-hidden="true">
            <label htmlFor="f-company">Company</label>
            <input id="f-company" name="company" type="text" tabIndex={-1} autoComplete="off" />
          </div>
          <p className="hello__status" role="alert">{status}</p>
          <button className="btn btn--solid hello__send" type="submit" disabled={sending}>
            <span>{sending ? "Sending..." : "Send Message"}</span>
            <Icon name="send" />
          </button>
        </form>
      </dialog>

      <div className="toast" role="status" aria-live="polite" data-on={toast ? "" : undefined}>
        {toast && (
          <>
            <p className="toast__title">{toast.title}</p>
            <p className="toast__text">{toast.text}</p>
          </>
        )}
      </div>
    </>
  );
}
