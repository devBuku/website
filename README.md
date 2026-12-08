<div align="center">

# Shubhayan Bagchi

**Personal portfolio and notes site — backend, fullstack and web developer.**

[Live site](https://devbuku.vercel.app) · [Projects](https://devbuku.vercel.app/projects) · [About](https://devbuku.vercel.app/about) · [Notes](https://devbuku.vercel.app/notes)

![Next.js](https://img.shields.io/badge/Next.js-16.5-000000?style=flat-square&logo=next.js&logoColor=white)
![React](https://img.shields.io/badge/React-19.3-087ea4?style=flat-square&logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178c6?style=flat-square&logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4.3-06b6d4?style=flat-square&logo=tailwindcss&logoColor=white)
![Zod](https://img.shields.io/badge/Zod-4.6-3e67b1?style=flat-square)
![Node.js](https://img.shields.io/badge/Node.js-20+-3c873a?style=flat-square&logo=node.js&logoColor=white)

</div>

A fast, server-rendered portfolio built with the Next.js App Router, TypeScript, Tailwind CSS and Zod. The design is deliberately quiet: monochrome, square-cornered, one 1px line colour, no gradients, shadows or icon libraries. Motion is limited to a short opacity fade and a 4px rise, and it respects `prefers-reduced-motion`.

> [!NOTE]
> Every fact on the site lives in `src/content/*.ts` and is validated against a Zod schema at build time. Unknown values stay explicit placeholders and render as `TBD` — no project fact, metric, link or date is guessed.

## Contents

- [Highlights](#highlights)
- [Tech stack](#tech-stack)
- [Getting started](#getting-started)
- [Scripts](#scripts)
- [Project structure](#project-structure)
- [Editing content](#editing-content)
- [API routes](#api-routes)
- [Testing](#testing)
- [Deployment](#deployment)

## Highlights

- **Server components by default.** Only the theme toggle and the scroll-reveal observer ship client JavaScript.
- **Typed content pipeline.** Content is plain TypeScript, parsed by Zod, so bad data fails the build instead of the page.
- **Honest placeholders.** Missing facts are modelled explicitly, audited by `pnpm check:content` and rendered as `TBD`.
- **SEO built in.** Canonical URLs, per-page metadata, a generated 1200×630 Open Graph image, `sitemap.xml` and `robots.txt`.
- **Accessible theming.** Light and dark palettes driven by CSS variables, persisted in `localStorage`, with no flash on load.
- **Hardened API helpers.** Detail-free error responses, Zod body parsing and an in-memory rate limiter behind `/api`.
- **Three test layers.** Unit, component and integration tests with Vitest, plus real-browser tests with Playwright.

## Tech stack

| Area                     | Choice                                                         |
| ------------------------ | -------------------------------------------------------------- |
| Framework                | [Next.js 16](https://nextjs.org) App Router, React 19          |
| Language                 | TypeScript 5, strict mode                                      |
| Styling                  | Tailwind CSS 4 with design tokens as CSS variables             |
| Content                  | Typed TypeScript files validated with [Zod 4](https://zod.dev) |
| Unit / integration tests | [Vitest](https://vitest.dev) and React Testing Library         |
| End-to-end tests         | [Playwright](https://playwright.dev) with Chromium             |
| Hosting                  | [Vercel](https://vercel.com)                                   |

## Getting started

**Prerequisites:** Node.js 20 or newer and pnpm 12 or newer.

```bash
pnpm install
pnpm dev
```

Open <http://localhost:3000>.

## Scripts

| Command              | Description                                                 |
| -------------------- | ----------------------------------------------------------- |
| `pnpm dev`           | Start the development server with Turbopack.                |
| `pnpm build`         | Create a production build.                                  |
| `pnpm start`         | Serve the production build.                                 |
| `pnpm lint`          | Run ESLint.                                                 |
| `pnpm typecheck`     | Type-check the project without emitting files.              |
| `pnpm check:content` | Validate content and list every placeholder or `TBD` value. |
| `pnpm test`          | Run the Vitest suite once.                                  |
| `pnpm test:watch`    | Run Vitest in watch mode.                                   |
| `pnpm test:coverage` | Run Vitest with the API and limiter coverage gate.          |
| `pnpm test:e2e`      | Build, start on port 3100 and run the Playwright suite.     |

Before finishing a change, run `pnpm lint`, `pnpm typecheck`, `pnpm test` and `pnpm build`. Use `pnpm check:content` whenever content changes.

## Project structure

```text
src/
  app/                    App Router routes
    page.tsx              Home: hero, selected work, projects, metrics, contact
    projects/             Index and per-project case studies
    about/                Bio, portrait, education, roles, skills
    notes/                Note topics (no articles published yet)
    api/health/           Health check with explicit method handling
    api/[...path]/        JSON 404 for unknown API paths
    og/                   Generated 1200×630 Open Graph image
    sitemap.ts            sitemap.xml generated from site content
    robots.ts             robots.txt
    layout.tsx            Fonts, theme script, header, footer, metadata base
  components/             Server components; Reveal and ThemeToggle are client
    figures/              Hand-written SVG diagrams for case studies
    icons/                Inline SVG icon components
  content/                All facts and copy, each parsed by a Zod schema
    schema.ts             Zod schemas and inferred types
  lib/
    api/                  Error helpers, JSON body parsing, handler wrapper
    rate-limit.ts         Fixed-window limiter used by the API proxy
    metadata.ts           Shared per-page metadata helper
  proxy.ts                Rate limiting for /api/:path*
scripts/check-content.ts  Content and placeholder audit
tests/                    Unit, component, integration and end-to-end tests
docs/testing.md           Test layers, commands and coverage notes
public/                   Portrait, resume PDF, favicon
```

## Editing content

All copy and facts live in `src/content/*.ts`. Components read content; they never hard-code a project fact. If a value is unknown, keep it as an explicit placeholder and let the UI render `TBD` — never guess a number, date, link or role.

| File                           | What it holds                                                             |
| ------------------------------ | ------------------------------------------------------------------------- |
| `src/content/projects.ts`      | Projects, stacks, links, metrics, case studies and featured flags.        |
| `src/content/skills.ts`        | Skill areas with `using`, `learning` or `null` (TBD) status.              |
| `src/content/about.ts`         | Bio, education, roles and portrait metadata.                              |
| `src/content/notes.ts`         | Note topics; they render as “writing up soon” until article routes exist. |
| `src/content/home.ts`          | Section labels, kickers and home-page copy.                               |
| `src/content/projects-copy.ts` | Labels for the projects index and case-study pages.                       |
| `src/content/site.ts`          | Name, description, canonical URL, location, links and resume path.        |

A few rules the schemas enforce:

- **Projects** need a lowercase hyphenated `slug`, a `summary`, a `stack` and a `caseStudy`. Every project is added to `generateStaticParams`.
- **Metrics** need a value when `status` is `measured`, and must have `value: null` when `status` is `placeholder`.
- **Featured projects** set `featured: true`; the home page and projects index use that flag.
- **Private projects** may not expose public repo, demo or docs links.
- **Site links** are either `live` with an `href`, or `placeholder` and rendered as `TBD`.
- **`site.url`** is the canonical origin used by the sitemap, robots, canonical tags and Open Graph image. Change it in one place.

After editing content, run:

```bash
pnpm check:content
pnpm test
pnpm build
```

> [!TIP]
> `pnpm check:content` prints a count of projects, skill areas, skills and note topics, then lists every placeholder. Treat that list as the project’s to-do list for real facts.

## API routes

The site is mostly static, but the `/api` surface is set up so features can be added safely.

| Route                | Behaviour                                                                                                       |
| -------------------- | --------------------------------------------------------------------------------------------------------------- |
| `GET /api/health`    | Returns `{ "status": "ok" }` with `Cache-Control: no-store`. Other methods return `405` with an `Allow` header. |
| `* /api/*` (unknown) | Returns a JSON `404` with the shared error shape.                                                               |

Rate limiting runs in `src/proxy.ts` for `/api/:path*`, keyed on the first `x-forwarded-for` address. It is a fixed-window limiter held in process memory, so on serverless each instance keeps its own count — it slows casual abuse, not a determined attacker.

| Environment variable   | Default | Purpose                        |
| ---------------------- | ------- | ------------------------------ |
| `RATE_LIMIT_MAX`       | `60`    | Requests allowed per window.   |
| `RATE_LIMIT_WINDOW_MS` | `60000` | Window length in milliseconds. |

> [!IMPORTANT]
> Route handlers are wrapped in `withErrorHandling`, validate input with Zod, parse bodies with `parseJsonBody`, and return errors only through `src/lib/api/errors.ts`. Stack traces, internal messages and request bodies never reach the client or the log.

## Testing

Tests run at three layers: unit and integration tests with Vitest, and browser tests with Playwright against the production build.

```bash
pnpm test
pnpm test:coverage
pnpm test:e2e
```

| Layer       | Tool                               | What it proves                                                                            |
| ----------- | ---------------------------------- | ----------------------------------------------------------------------------------------- |
| Unit        | Vitest (`node`)                    | Schemas, API helpers and the limiter in isolation.                                        |
| Component   | Vitest (`jsdom`) + Testing Library | Rendered fallbacks and cards, including what they must not show.                          |
| Integration | Vitest (`node`)                    | Route handlers, the catch-all and the proxy called with real `Request` objects.           |
| End to end  | Playwright + Chromium              | The production build over HTTP: rendering, status codes, theme, layout and rate limiting. |

`pnpm test:e2e` owns its server: it builds the app, starts it on port 3100 with a short rate-limit window, and runs Chromium. See [docs/testing.md](docs/testing.md) for the layers, what is mocked and why, and what coverage does and does not prove.

## Deployment

The site is set up for Vercel.

1. Set `site.url` in `src/content/site.ts` to the production origin.
2. Optionally set `RATE_LIMIT_MAX` and `RATE_LIMIT_WINDOW_MS` for the API limiter.
3. Build and deploy:

   ```bash
   pnpm build
   ```

The Vercel framework preset is Next.js; no extra configuration is needed.

After deploying, check:

- `/` renders in both colour themes.
- `/projects` and a project page return `200`.
- `/sitemap.xml`, `/robots.txt` and `/og` respond correctly.
- `/api/health` returns `200`, and an unknown `/api/*` path returns a JSON `404`.
- `/resume.pdf` is served as `application/pdf`.
