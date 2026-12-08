# Shubhayan Bagchi — portfolio

Personal portfolio and notes site for Shubhayan Bagchi. Backend, fullstack and
web developer roles.

Built with the Next.js App Router, TypeScript, Tailwind CSS and Zod. The design
is monochrome, square-cornered and deliberately quiet: one 1px line colour, no
gradients, shadows, emojis or icon libraries, and motion limited to a short
opacity and 4px rise that respects `prefers-reduced-motion`.

## Getting started

Requires Node.js 20 or newer and pnpm.

```bash
pnpm install
pnpm dev
```

Open http://localhost:3000.

## Scripts

| Command | What it does |
| --- | --- |
| `pnpm dev` | Start the development server. |
| `pnpm build` | Production build. |
| `pnpm start` | Serve the production build. |
| `pnpm lint` | ESLint. |
| `pnpm typecheck` | TypeScript, no emit. |
| `pnpm check:content` | Validate content and list every placeholder or TBD value. |
| `pnpm test` | Run the Vitest suite once. |
| `pnpm test:watch` | Run Vitest in watch mode. |
| `pnpm test:coverage` | Run Vitest with the API and limiter coverage gate. |
| `pnpm test:e2e` | Build, start on port 3100 and run the Playwright suite. |

Before finishing any change, run `pnpm lint`, `pnpm typecheck`, `pnpm test` and
`pnpm build`. `pnpm check:content` is useful whenever content changes.

## Structure

```text
src/
  app/                  App Router routes
    page.tsx            Home: hero, selected work, projects, metrics, contact
    projects/           Index and per-project case studies
    about/              Bio, portrait, education, roles, skills
    notes/              Note topics (no articles published yet)
    og/                 Generated 1200x630 Open Graph image
    sitemap.ts          sitemap.xml from site content
    robots.ts           robots.txt
    layout.tsx          Fonts, theme script, header, footer, metadata base
  components/           Server components; Reveal and ThemeToggle are client
  content/              All facts and copy, each parsed by a Zod schema
  lib/                  Labels, per-page metadata helper
scripts/check-content.ts  Content and placeholder audit
tests/                  Unit, component, integration and end-to-end tests
docs/testing.md         The three test layers, commands and coverage notes
public/                 Portrait, resume PDF, favicon
```

## Editing content

All facts live in `src/content/*.ts` and are validated with Zod from
`src/content/schema.ts`. Components read content; they never hard-code a project
fact. If a value is unknown, keep it as an explicit placeholder and let the UI
render `TBD` — never guess a number, date, link or role.

- **Projects** — `src/content/projects.ts`. Each project needs a lowercase
  hyphenated `slug`, a `summary`, a `stack`, and a `caseStudy`. Projects appear
  on `/projects/<slug>`, and every project is added to `generateStaticParams`.
  Mark featured projects with `featured: true`; the home page and the projects
  index use that flag.
- **Metrics** — a measured metric needs a `value`; a placeholder metric must
  have `value: null`. Placeholder metrics always render the `[placeholder]` tag.
- **Skills** — `src/content/skills.ts`. Group skills into areas and set
  `status` to `using`, `learning` or `null` for TBD. `onHome` chooses which areas
  appear on the home page.
- **Profile** — `src/content/about.ts` holds the bio, education, roles and
  portrait metadata. `src/content/notes.ts` lists note topics; topics render as
  "writing up soon" until an article route exists.
- **Site settings** — `src/content/site.ts` holds the name, description, url,
  location and links. `site.url` is the canonical origin used by the sitemap,
  robots, canonical tags and the Open Graph image, so change it in one place
  when the production domain changes.
- **Resume** — `site.resume` points at `public/resume.pdf`. Replace that file to
  update the linked CV.

Add or edit content and then run:

```bash
pnpm check:content
pnpm test
pnpm build
```

## Tests

Tests run at three layers: unit and integration tests with Vitest, and browser
tests with Playwright against the production build.

```bash
pnpm test
pnpm test:coverage
pnpm test:e2e
```

See [docs/testing.md](docs/testing.md) for the commands, the layers, what is
mocked and why, and what coverage does and does not prove.

## Deploy

The site is set up for Vercel. Set `site.url` in `src/content/site.ts` to the
production origin, then build and deploy:

```bash
pnpm build
```

On Vercel, the framework preset is Next.js; no extra configuration is needed.
After deploying, check `/sitemap.xml`, `/robots.txt`, `/og` and a project page,
and confirm both colour themes.
