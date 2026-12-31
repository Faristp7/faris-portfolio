# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev      # Start development server at localhost:3000
npm run build    # Production build
npm run start    # Start production server
npm run lint     # Run ESLint
```

There is no test suite.

## Architecture

Single-page portfolio on **Next.js 16 (App Router)**, **React 19**, **TypeScript**. One long page read top to bottom, designed phone first (most visitors are on mobile).

- `lib/content.ts`: everything the page says (socials, chapters, skills, projects, archive, roles) and the contact settings (`formEndpoint`, `calendarUrl`). Edit copy here, not in the components.
- `app/page.tsx`: a server component that composes the page from `components/site/*`.
- `components/site/`: `hero` (the poster and introduction), `about` (01 About, 02 Skills), `projects` (03), `closing` (04 Experience, 05 Resume, 06 Contact, footer). These are server-rendered markup. What needs state is a small client component of its own: `nav` (the dock at the foot of the screen and the index menu), `film`, `archive` (toggle and search), `dialogs` (case studies, Say Hello form, toast). Dialogs are opened from anywhere by `data-open-case="<id>"`, `data-open-hello` or `data-schedule`. `letter` is the resume read on the page: a link with `data-open-resume` opens it out of an envelope (a GSAP timeline, skipped under reduced motion). It shows images of `public/resume.pdf` kept in `public/assets/resume/`; render them again when the PDF changes.
- `components/motion.tsx` (`"use client"`): all scroll-linked motion (GSAP ScrollTrigger; Lenis smooth scrolling for mouse and trackpad only). It finds elements by `data-*` attributes (`data-split`, `data-scrub-words`, `data-rise`, `data-stretch`, `data-pcard`, `data-count`, `data-timeline`, `data-marquee`, `data-progress`), listed at the top of the file. Motion is an enhancement: the page must stay complete without it, and none of it runs under `prefers-reduced-motion`. Nothing is pinned by script; stacking uses `position: sticky`.
- `app/layout.tsx`: metadata/viewport, fonts through `next/font/google` (Archivo with its width axis, JetBrains Mono for labels), the portrait preload and the JSON-LD.
- Images are plain `<img>`/`<video>` with hand-made `srcSet`s and root-absolute paths (`/assets/...`, `/resume.pdf`).

### Styling

`app/globals.css` is plain CSS, written phone first with the wider layouts at the end (`min-width: 600px / 900px / 1040px`). Three colours (bone, ink, signal orange) and one typeface used across its width axis. **There is no Tailwind on the page.** Do not add `@import "tailwindcss"`, because its preflight would change the design. `postcss.config.mjs` still lists `@tailwindcss/postcss`, which does nothing without the import.

On phones: keep touch targets at 44px or more, keep form inputs at 16px (iOS zooms otherwise), use `svh`/`dvh` and the safe-area insets, and leave room for the dock (`--dock-clear`). The name is sized to span the screen by `--t-name` (FARIS is 2.113em wide at Archivo's narrowest, heaviest setting).

`components/ui/` and `hooks/` hold leftover shadcn/ui primitives that the page doesn't use. Treat them as third-party.
