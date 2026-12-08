# Joren Bagadiong — Portfolio v2

Personal portfolio site for Joren Bagadiong, frontend web developer. Built with Next.js (App Router), React 19, TypeScript, and Tailwind CSS, scroll-linked Framer Motion animation, light and dark themes, and stair-wipe page transitions.

## Tech stack

- **Framework:** [Next.js 15](https://nextjs.org) (App Router, Turbopack in dev)
- **UI:** React 19, TypeScript, Tailwind CSS 3, [shadcn/ui](https://ui.shadcn.com) components on Radix UI primitives
- **Animation:** Framer Motion (transitions, reveals, tilt), [Anime.js](https://animejs.com) v4 (name, ring, stair-wipe label). The profile timeline line uses Framer Motion `useScroll`
- **Theming:** next-themes (light, dark, system)
- **Forms:** react-hook-form + Zod validation, sent through [EmailJS](https://www.emailjs.com)
- **Notifications:** sonner
- **Icons:** react-icons

## Layout

The site is one scrolling page ([app/page.tsx](app/page.tsx)) with these sections, each in [components/sections/](components/sections/):

| Anchor        | Content                                                             |
| ------------- | ------------------------------------------------------------------- |
| `#home`       | Intro, photo, Hire me, CV download, social links, experience badge  |
| `#about`      | About intro, stat counters, core strengths                          |
| `#work`       | Featured projects with parallax previews, then an Earlier work list |
| `#experience` | Experience, education and certification timelines                   |
| `#skills`     | Grouped skills and a scrolling ticker                               |
| `#contact`    | Contact details and form (EmailJS)                                  |


Case studies stay as their own pages at `/projects/[slug]` ([app/projects/[slug]/page.tsx](app/projects/[slug]/page.tsx)). The old `/about`, `/profile`, `/projects`, `/work` and `/contact` URLs permanently redirect to their section. `app/sitemap.ts` and `app/robots.ts` serve `/sitemap.xml` and `/robots.txt`.

Years of experience are computed from the October 2020 start (`yearsOfExperience()` in `lib/site-data.ts`), so the copy updates on each build.

`/spendwise`, `/motionlab` and `/pokelab` are not part of this codebase. [next.config.ts](next.config.ts) rewrites them to separate Vercel deployments, so they're served under this domain.

## Getting started

Requirements: Node.js 20.19 or later, and Yarn (the repo ships a `yarn.lock`).

```bash
yarn install
yarn dev
```

Then open [http://localhost:3000](http://localhost:3000).

### Environment variables

The contact form needs EmailJS credentials. Create `.env.local` in the project root:

```bash
NEXT_PUBLIC_EMAILJS_SERVICE_ID=your_service_id
NEXT_PUBLIC_EMAILJS_TEMPLATE_ID=your_template_id
NEXT_PUBLIC_EMAILJS_PUBLIC_KEY=your_public_key
```

You can find these values in the EmailJS dashboard. Every other page works without them; only form submission will fail.

## Scripts

| Command         | What it does                        |
| --------------- | ----------------------------------- |
| `yarn dev`      | Start the dev server with Turbopack |
| `yarn build`    | Build for production                |
| `yarn start`    | Serve the production build          |
| `yarn lint`     | Run ESLint (`next lint`)            |
| `yarn format`   | Format the codebase with Prettier   |
| `yarn test`     | Run unit tests (Vitest)             |
| `yarn test:e2e` | Run end-to-end tests (Playwright)   |

## Project structure

```
app/                 Routes (App Router), root layout, global styles
components/          Site components (Header, Nav, MobileNav, Social, Photo, transitions, ...)
components/ui/       shadcn/ui components (button, form, input, sheet, ...)
lib/                 Site data, hooks, helpers
components/three/    Particle background (React Three Fiber)
components/motion/   Reduced-motion-aware motion wrappers
public/assets/       Profile photo, project thumbnails, resume PDFs
```

## Testing

```bash
yarn test                      # unit tests (Vitest)
npx playwright install chromium  # one-time browser download
yarn test:e2e                  # builds, serves and runs Playwright specs
E2E_PORT=3260 yarn test:e2e    # use another port if 3100 is busy
```

`yarn test:e2e` always builds and serves a fresh production build on `E2E_PORT` (default 3100); it never reuses an already running server.

E2E specs import from `tests/e2e/fixtures.ts`, which marks the first-load intro as played so it does not race the tests.

## Particle background

The background is one page-independent constellation, rendered by a single persistent canvas in the root layout. The point pattern lives in [components/three/patterns](components/three/patterns), the field and shaders in [components/three/ParticleField.tsx](components/three/ParticleField.tsx) and [components/three/shaders.ts](components/three/shaders.ts). There is no per-route pattern: the same constellation shows on every page. The first visit plays an assembling intro ([components/IntroLoader.tsx](components/IntroLoader.tsx)).

## Updating content

Content lives in one data file. You don't need a CMS:

- **Experience, education, skills, certifications, projects, socials:** [lib/site-data.ts](lib/site-data.ts)
- **About Me intro and core strengths:** `about` in [lib/site-data.ts](lib/site-data.ts). The two most recent roles show their responsibilities openly; older ones sit behind a toggle (`expanded` in [app/about/page.tsx](app/about/page.tsx))
- **Nav links:** `navLinks` in [lib/site-data.ts](lib/site-data.ts)
- **Resume:** drop the PDF in `public/assets/files/` and update the `href` in [components/DownloadCVButton.tsx](components/DownloadCVButton.tsx)
- **Theme colors:** CSS variables in [app/globals.css](app/globals.css). Use `text-accent-text` for small accent text (AA contrast in both themes)
- **SEO metadata:** `metadata` in [app/layout.tsx](app/layout.tsx)

## Deployment

The site is deployed on [Vercel](https://vercel.com). Add the three `NEXT_PUBLIC_EMAILJS_*` variables in the Vercel project settings before you deploy. The `/motionlab` and `/pokelab` rewrites need those external deployments to stay live.
