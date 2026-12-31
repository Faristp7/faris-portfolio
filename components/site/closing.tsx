/* eslint-disable @next/next/no-img-element -- the cut-out bust is served as authored */
import { roles, socials } from "@/lib/content";
import { Label } from "./about";
import { Icon } from "./icon";

/* 04 Experience */
export function Experience() {
  return (
    <section className="experience sheet-top" id="experience" aria-labelledby="exp-title" data-chapter="04">
      <div className="wrap">
        <Label n="04">Experience</Label>
        <h2 className="title" id="exp-title" data-split="">Where I&apos;ve Worked</h2>
        <div className="timeline" data-timeline="">
          <span className="timeline__line" aria-hidden="true"><i data-timeline-fill="" /></span>
          <ol className="timeline__list" role="list">
          {roles.map((r) => (
            <li className="role" key={r.company} data-rise="">
              <p className="role__period micro">{r.period}</p>
              <div className="role__body">
                <h3 className="role__head">
                  <span className="role__company">{r.company}</span>{" "}
                  <span className="role__title micro">{r.title}</span>
                </h3>
                <p className="role__desc">{r.desc}</p>
              </div>
            </li>
          ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

/* 05 Resume */
export function Resume() {
  return (
    <section className="resume" id="resume" aria-labelledby="resume-title" data-chapter="05">
      <div className="wrap">
        <Label n="05">Resume</Label>
        <h2 className="title" id="resume-title" data-split="">Download My CV</h2>
        <article className="cv" data-rise="">
          <header className="cv__head micro">
            <p>Curriculum Vitae</p>
            <p>.pdf</p>
          </header>
          <h3 className="cv__title">Faris — Full Stack Developer</h3>
          <p className="cv__text">
            2+ years of full-stack experience building production-grade web applications for clients across Dubai. Specialized in React, Next.js, Node.js, and TypeScript.
          </p>
          <dl className="cv__facts">
            <div><dt>Years Experience</dt><dd data-count="2" data-suffix="+">2+</dd></div>
            <div><dt>Projects Shipped</dt><dd data-count="5" data-suffix="+">5+</dd></div>
            <div><dt>Technologies</dt><dd data-count="15" data-suffix="+">15+</dd></div>
          </dl>
          <div className="cv__actions">
            <a className="btn btn--accent dl" href="/resume.pdf" download="Faris-Full-Stack-Developer.pdf" data-download="">
              <span className="dl__icon"><Icon name="download" /><Icon name="check" /></span>
              <span className="dl__text"><span>Download PDF</span><span aria-hidden="true">Downloaded</span></span>
            </a>
            <a className="btn btn--line" href="/resume.pdf" data-open-resume="">
              <span>View Online</span>
              <Icon name="arrow-ur" />
            </a>
          </div>
        </article>
      </div>
      <div className="marquee" aria-hidden="true" data-marquee="">
        <div className="marquee__track">
          {Array.from({ length: 4 }, (_, i) => (
            <span className="marquee__item" key={i}>What&apos;s Next?<i /></span>
          ))}
        </div>
      </div>
    </section>
  );
}

/* 06 Contact */
export function Contact() {
  return (
    <section className="contact sheet-top" id="contact" aria-labelledby="contact-title" data-chapter="06">
      <div className="wrap">
        <Label n="06">What&apos;s Next?</Label>
        <h2 className="title contact__title" id="contact-title" data-split="">Let&apos;s work together.</h2>
        <div className="contact__row">
          <p className="contact__text" data-rise="">
            I&apos;m currently looking for new opportunities. Whether you have a question or just want to say hi, I&apos;ll try my best to get back to you!
          </p>
          <div className="contact__actions" data-rise="">
            <button className="btn btn--solid" type="button" data-open-hello="">
              <Icon name="send" />
              <span>Say Hello</span>
            </button>
            <button className="btn btn--line" type="button" data-schedule="">
              <Icon name="calendar" />
              <span>Schedule a Call</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="footer sheet-top">
      <div className="outro" aria-hidden="true">
        <span className="outro__bust">
          <img src="/assets/portrait/faris-bust-640.webp" alt="" width="640" height="640" loading="lazy" decoding="async" />
        </span>
        <p className="outro__word" data-stretch="in">FARIS</p>
      </div>
      <div className="wrap footer__row">
        <p className="footer__copy micro">© {new Date().getFullYear()} Faris Dev. All rights reserved.</p>
        <ul className="footer__social micro" role="list">
          {[socials[3], socials[1], socials[0], socials[2]].map((s) => (
            <li key={s.label}>
              <a href={s.href} target="_blank" rel="noopener noreferrer">{s.label}</a>
            </li>
          ))}
        </ul>
        <a className="footer__top micro" href="#top">
          <span>Back to top</span>
          <i aria-hidden="true" />
        </a>
      </div>
    </footer>
  );
}
