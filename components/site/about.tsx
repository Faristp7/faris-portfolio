import { skillGroups } from "@/lib/content";

function Label({ n, children }: { n: string; children: React.ReactNode }) {
  return (
    <p className="label micro">
      <span className="label__n">({n})</span>
      <span>{children}</span>
    </p>
  );
}

/* 01 About: one statement, read in word by word as it is scrolled through */
export function About() {
  return (
    <section className="about" id="about" aria-labelledby="about-title" data-chapter="01">
      <div className="wrap">
        <Label n="01">About</Label>
        <h2 className="about__statement" id="about-title" data-scrub-words="">
          I am Faris, a self-taught full-stack developer. I build scalable web applications, craft intuitive user experiences, and turn complex ideas into products.
        </h2>
        <p className="about__lede" data-rise="">
          Over the last 2+ years, I&apos;ve worked on real-world products across automotive, chemical, and eCommerce domains. My focus is building fast, scalable, and accessible digital experiences using React, Next.js, Node.js, TypeScript, PostgreSQL, and modern cloud technologies.
        </p>
      </div>
    </section>
  );
}

/* 02 Skills: the stack, top layer first */
export function Skills() {
  return (
    <section className="skills sheet-top" id="skills" aria-labelledby="skills-title" data-chapter="02">
      <div className="wrap">
        <Label n="02">My Arsenal</Label>
        <h2 className="title" id="skills-title" data-split="">Technologies I work with</h2>
        <div className="groups">
          {skillGroups.map((g, i) => (
            <section className="group" key={g.id} aria-labelledby={`g-${g.id}`} data-rise="">
              <header className="group__head">
                <span className="group__n micro">L{i + 1}</span>
                <h3 className="group__title" id={`g-${g.id}`}>{g.title}</h3>
                <span className="group__count micro">{String(g.items.length).padStart(2, "0")}</span>
              </header>
              <ul className="group__list" role="list">
                {g.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </div>
    </section>
  );
}

export { Label };
