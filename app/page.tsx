import { Motion } from "@/components/motion";
import { About, Skills } from "@/components/site/about";
import { Contact, Experience, Footer, Resume } from "@/components/site/closing";
import { Dialogs } from "@/components/site/dialogs";
import { Hero } from "@/components/site/hero";
import { Letter } from "@/components/site/letter";
import { Nav } from "@/components/site/nav";
import { Projects } from "@/components/site/projects";

/* The whole page, read from top to bottom. The sections are server-rendered markup; what needs
   state is a small client component of its own (Nav, Film, Archive, Dialogs, Letter), and <Motion />
   attaches the scroll-linked motion to the markup by its data-* attributes. */
export default function Home() {
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>

      <main id="main">
        {/* the poster stays put while the introduction and About ride up over it */}
        <div className="stage">
          <Hero />
          <About />
        </div>
        <Skills />
        <Projects />
        <Experience />
        <Resume />
        <Contact />
      </main>

      <Footer />

      <Nav />
      <Dialogs />
      <Letter />
      <Motion />
    </>
  );
}
