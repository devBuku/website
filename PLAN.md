# Portfolio Website: Build Plan for opencode

Dec 5, 2026 · @Shubhayan Bagchi

## Overview

This plan rebuilds devbuku.vercel.app as a fast, square-edged, monochrome Next.js portfolio. It is split into ten small phases so a free DeepSeek model in opencode can finish each one without losing context.

Your current site is static HTML, CSS and JS (github.com/devBuku/website, last updated October 2026) with a theme toggle and a Kolkata local-time line. Its project list becomes the seed content, and the old version is tagged `v1-static` before anything changes.

| Decision | Choice | Reason |
| --- | --- | --- |
| Framework | Next.js App Router, TypeScript, server components by default | SSR and SEO now, route handlers for the blog later |
| Styling | Tailwind CSS with design tokens as CSS variables | One place to control the palette, borders and spacing |
| Content | Typed TS data files validated with Zod; MDX for the blog later | No backend needed yet, and bad data fails the build |
| Motion | CSS transitions plus one small IntersectionObserver reveal; no animation library | Keeps the page light and the motion fast |
| Icons | Hand-written inline SVG | The minimalist-ui skill bans Lucide, Feather and Heroicons |
| Hosting | Vercel, same project as devbuku.vercel.app, built on branch `next-rebuild` | Preview deploy first, merge to main when it is ready |
| Backend | None in this plan | Blog comes later under `app/blog` |

Featured work, as I read your message: Pulse Check, Excalidraw clone (exbb), rtcamern and Swarlipi, with the College ERP as a private case study. VagDevi.ai, Quickbute, the Uber clone, the Omegle clone and random-walk go in a compact "more" list. Tell me if the featured set is wrong.

## Setup

Do this once, before Phase 1, so every later session starts from the same rules.

1. In the `website` repo, run `git tag v1-static`, push the tag, then create the branch `next-rebuild`.
2. Install the design skill in the project: `npx skills add https://github.com/leonxlnx/taste-skill --skill minimalist-ui`. Pick opencode if the installer lists it. If it does not, save the skill's SKILL.md in the repo and have AGENTS.md point to it.
3. Save this file as `AGENTS.md` in the repo root. opencode reads it at the start of each session.

```markdown
# AGENTS.md

## Project
Personal portfolio for Shubhayan Bagchi (GitHub: devBuku). Next.js App Router, TypeScript, Tailwind CSS. Target roles: backend, fullstack, web developer.

## Design
- For every UI task, use the minimalist-ui skill before writing markup.
- Square corners everywhere: border-radius 0 on buttons, badges, images, inputs, cards. This overrides any pill shape in the skill.
- Monochrome only. One 1px gray line colour for every border and divider.
- No gradients, no shadows, no emojis, no icon library. Icons are small inline SVG components in components/icons.
- No animation library. Motion is opacity plus a 4px translate, 150 to 250 ms, ease-out. Respect prefers-reduced-motion.

## Code
- Server components by default. Use "use client" only for the theme toggle and the scroll-reveal observer.
- Content lives in content/*.ts and is validated with Zod. Components never hard-code project facts.
- Never invent facts, numbers, links or dates. Unknown values are marked placeholder: true and rendered as TBD.
- Do not add a dependency without asking first.

## Workflow
- Work on one phase of PLAN.md per session and touch only files that phase needs.
- Before finishing, run lint, typecheck and build. All three must pass.
- Make one commit per phase with a clear message.
- End every session with: files changed, commands run and their results, anything unfinished.
```

Working rules for a free DeepSeek model. I have not checked its exact context limit, so these assume a modest one.

- Paste one phase at a time, never the whole plan. Open a fresh session per phase.
- Name the skill in each prompt, because it only runs when called by name.
- Ask for a five-bullet plan first, and approve it before any code is written.
- Read the diff before each commit. If the agent starts looping or rewriting files it was not asked to touch, stop, `git restore` the files, and restart the session.

## Content for the agent

The agent must only use facts from this section. Everything marked TBD stays marked TBD in the UI.

| Project | Type and status | What it is | Stack | Links |
| --- | --- | --- | --- | --- |
| Pulse Check | Personal, starting December | Website uptime monitor: add a site, scheduled HTTP checks, status and latency history, dashboard, failure and recovery alerts | Node.js, TypeScript, PostgreSQL, Redis worker (confirm frontend and queue library) | Repo TBD, demo TBD |
| Excalidraw clone (exbb) | Personal, in progress | Shared drawing whiteboard with rooms, auth and real-time collaboration, built as a Turborepo monorepo | Next.js, HTTP backend, WebSocket server, Prisma, PostgreSQL, Turborepo | github.com/devBuku/exbb, demo TBD |
| rtcamern | Personal, done | Real-time chat with sign-in, instant messaging, online status, photo and video sharing | React 19, Vite, TypeScript, Tailwind, Express 5, Socket.IO, MongoDB, Clerk, Multer, ImageKit, Docker | Live: rtcamern.onrender.com, docs and code on GitHub (free host, first load can be slow) |
| Swarlipi | Hackathon team, SIH 2023 national finalist | Turns a video into another language: transcribe, translate, re-voice, re-sync | Python, Flask, Whisper, Google Translate API, gTTS, pydub, moviepy | github.com/devBuku/swarlipi-full-project-demo |
| College ERP | Final-year team of 5, private | Admissions, exams, attendance, fees, library and a resume ingestor that scores student resumes against each job listing | PostgreSQL, Express, React, Node.js, Redis, Prisma, Docker, Nginx, TypeScript, Tailwind, Zustand, TanStack Query, Zod, JWT | Private repo, walkthrough on request |

More, shown as a compact list: VagDevi.ai (college tech fest winner, React, Flask, Gemini API, MongoDB), Quickbute (food ordering with Stripe), Uber clone (in progress), Omegle clone (in progress), random-walk (C, SDL2, POSIX threads).

College ERP case study facts, from your resume and message. You wrote the library, exams and results, and dashboard reporting APIs, plus JWT role-based access. Your note says Redis powers an ingestor that scores uploaded student resumes against each listed job, with Nginx as the reverse proxy. Your role on the ingestor itself is TBD, since the old resume does not list it, so confirm it before it goes on the site.

### Metrics policy

Every metric is an object with `label`, `value`, `unit` and `status`, where status is either `measured` or `placeholder`. A placeholder renders in muted gray with a visible `[placeholder]` tag so nobody mistakes it for a measurement, which matches your own roadmap rule to include measurable claims only when measured.

| Project | Metric examples | Status for now |
| --- | --- | --- |
| rtcamern | Your benchmark numbers (send them to me or paste them into the content file) | Measured once you provide them |
| Pulse Check | Check interval, p95 check latency, checks per minute handled by one worker | Placeholder until measured |
| Excalidraw clone | Message fan-out latency, concurrent users per room | Placeholder until measured |
| College ERP, Swarlipi | No metrics yet | Omit rather than invent |

### Reference ceilings from public benchmarks

These are other people's numbers on their hardware, so treat them as hypotheses to test, not as claims for the site. None of them may appear as your own measurement.

| Technology | Published figure | Conditions and caveats | Source |
| --- | --- | --- | --- |
| Socket.IO (rtcamern, and exbb if it uses Socket.IO) | About 30,000 clients each receiving a 1 KB message every second from one Node process, which sat at 100% CPU. Heap was about 1.5 GB | One 4-core, 8 GB AWS c5a.xlarge, secure WebSockets behind a load balancer, 15-minute test. Overall machine CPU was only about 35% because one Node process uses one core | [benchmark repo](https://github.com/ezioda004/benchmark-socketio-uwebsockets) |
| Socket.IO, OS limits | Stalls near 1,000 connections at the default open-files limit of 1,024, and near 28,000 at the default local-port range. Tuned, about 55,000 per incoming IP | From Socket.IO's own guide. The port limit matters mostly for a single load-test machine | [Socket.IO docs](https://socket.io/docs/v4/performance-tuning/) |
| Socket.IO, rule of thumb | 10,000 to 30,000 concurrent connections per instance | A rough claim from a vendor that sells a competing service, not a measurement | [Ably](https://ably.com/topic/scaling-socketio) |
| Plain WebSocket server (uWebSockets) | About 120,000 clients at roughly 70% Node CPU, about 150,000 at full CPU. The author reports about 5x Socket.IO | Same test and machine. Your roadmap does not name the WebSocket library for exbb, and the common `ws` package was not measured there | [benchmark repo](https://github.com/ezioda004/benchmark-socketio-uwebsockets) |
| Redis (ERP, Pulse Check) | Without pipelining the docs example shows SET at 180,180 and LPUSH at 188,323 requests per second. With a pipeline of 16 on a MacBook Air 11 inch: SET 1.54 million, GET 1.81 million per second. About 50,000 queries per second held at over 60,000 connections | redis-benchmark on the docs authors' machines. Commands run on one thread, and the docs warn against extrapolating from these numbers | [Redis docs](https://redis.io/docs/latest/operate/oss_and_stack/management/optimization/benchmarks/) |
| BullMQ on Node 24 (only if your queue library is BullMQ) | At concurrency 100: 30,102 jobs per second processed over 50,000 jobs, 34,176 over 100,000, about 11,100 when each job does CPU work, and 45,290 added per second in bulk | MacBook Pro M2 Pro with Redis in local Docker. The authors say real Redis latency and dedicated workers will change it | [BullMQ article](https://bullmq.io/articles/benchmarks/bunjs-vs-nodejs/) |
| PostgreSQL (ERP, exbb, Pulse Check) | Default `max_connections` is 100 | Each connection is a separate OS process. A pooler such as PgBouncer lets thousands of clients share a small pool; one managed-database doc cites up to 10,000 client connections | [Snowflake guide](https://www.snowflake.com/en/developers/postgres/connection-management/), [Selectel docs](https://docs.selectel.ru/en/managed-databases/postgresql/connection-pooler/) |
| Express HTTP, MongoDB | No figure | I did not find a source I would trust, so measure these yourself | None |

For Pulse Check, the work is mostly waiting on other sites, so a worker's ceiling is roughly its concurrency divided by the average check time. For example, 100 concurrent checks at 500 ms each is about 200 checks per second, which at a 60-second interval covers about 12,000 monitors. That is my arithmetic, an upper bound before database writes and network limits.

To get real numbers for the site, load-test rtcamern on your own VPS with Artillery or a client script, as the Socket.IO load-testing guide describes, and record cores, RAM, connections held and p95 message latency next to each result. The same table then answers why a VPS lists its cores.

## Design spec

The page structure comes from laravel.com, and the look comes from the minimalist-ui skill plus your own rules: sharp square edges, monochrome, gray lines, subtle fast motion, light weight.

| Laravel pattern | How it is used here |
| --- | --- |
| One-sentence hero with two links | Name, one line about backend and fullstack work, links to Projects and Resume |
| Numbered feature list, 01 to 06 | "What I work on": numbered rows such as HTTP backends and auth, real-time with WebSockets, queues and Redis, databases, testing, deployment. Each row carries a status label, using or learning |
| "FIG.01" technical figures | Inline SVG diagrams with a FIG label: ERP resume ingestor, Excalidraw event path, Pulse Check pipeline (labelled planned until built) |
| Large metric callouts | Project metrics in a row, with the placeholder tag where unmeasured |
| Writing list | Notes and blog index, hidden until there is a first post |
| Multi-column footer | Pages, Elsewhere (GitHub, LinkedIn), Contact |

### Visual rules

- **Palette:** warm off-white background with off-black text, per the skill. Dark mode inverts the same gray scale. Use the skill's `#EAEAEA` for every 1px line in light mode and a matching low-contrast gray in dark mode.
- **Edges:** border-radius 0 on everything. Visible 1px lines separate sections and grid cells.
- **Type:** serif headings with tight tracking, a geometric sans for body text, and a monospace for labels, figures and metrics. The agent takes exact families from the skill's guidance and loads them with `next/font`.
- **Spacing:** one max content width near 1080px, a 12-column grid, and large vertical gaps between sections.
- **Photos:** one portrait and project screenshots, converted to grayscale, square-cropped, served with `next/image`.
- **Figures:** 1px gray strokes, square nodes, monospace labels, no colour, readable at phone width.
- **Motion:** reveal on scroll with opacity and a 4px rise over 200 ms, stagger of at most 40 ms, link and border changes in 150 ms. No parallax, no page transitions, and everything off under reduced-motion.
- **Weight:** client JavaScript only for the theme toggle and the reveal observer. Every other component is a server component.

## Phases

Run the phases in order, one per opencode session. Each prompt starts with the same line so the agent loads its rules and the skill. Commands assume pnpm, so swap in npm if that is what you use.

### Phase 0: Scaffold (you, about 15 minutes)

Do this by hand, because `create-next-app` needs an empty folder.

1. On branch `next-rebuild`, move the old static files out of the way, for example `git rm -r` them, since `v1-static` keeps a copy.
2. Run `pnpm create next-app@latest . --ts --tailwind --eslint --app --src-dir --import-alias "@/*" --use-pnpm`.
3. Add `AGENTS.md` from the Setup section and save this doc as `PLAN.md`.
4. Run `pnpm dev`, `pnpm lint` and `pnpm build`, then commit.

**Done when:** the default Next.js page loads and lint and build pass.

### Phase 1: Design tokens and layout shell

```text
Read AGENTS.md and Phase 1 of PLAN.md. Use the minimalist-ui skill.
First give me a five-bullet plan and wait for my approval.
Then build: CSS variable tokens for colour, line, spacing and type in globals.css (light and dark); fonts via next/font; a root layout with a header (name, nav: home, projects, notes, about, github, linkedin, resume, email) and a four-column footer; a theme toggle as the only client component, with no flash on load.
Border radius 0 everywhere. No gradients, shadows, emojis or icon library.
```

**Done when:** every route shares the header and footer, the theme toggle persists across reloads without a flash, and nothing has rounded corners.

### Phase 2: Content layer

```text
Read AGENTS.md and Phase 2 of PLAN.md. Use the minimalist-ui skill if any UI is touched.
Give me a five-bullet plan first.
Create content/projects.ts, content/skills.ts and content/site.ts, with Zod schemas in content/schema.ts. A project has slug, title, kind (personal, team, hackathon), status, summary, stack, links, featured, private, and metrics. A metric has label, value, unit and status (measured or placeholder).
Use only the facts in the Content section of PLAN.md. Mark anything unknown TBD. Add a script, pnpm check:content, that validates all content and prints every placeholder.
```

**Done when:** `pnpm check:content` passes, lists the placeholders, and fails if a required field is missing.

### Phase 3: Home page

```text
Read AGENTS.md and Phase 3 of PLAN.md. Use the minimalist-ui skill.
Plan first, five bullets.
Build the home page from content/ only: hero (name, one line, two square buttons), numbered "What I work on" list with a using or learning label, featured projects as a square bento grid with 1px lines, metric callouts that show the [placeholder] tag when status is placeholder, and a short contact block.
No client components other than those already allowed.
```

**Done when:** the home page reads well at 375px and 1440px, and no text is hard-coded in the components.

### Phase 4: Projects index and case studies

```text
Read AGENTS.md and Phase 4 of PLAN.md. Use the minimalist-ui skill.
Plan first, five bullets.
Build /projects (featured first, then a compact "more" list) and /projects/[slug] using generateStaticParams. Each case study has: summary, stack, links, metrics, figure slot, and sections for problem, architecture, hard part, and what I would change, with TBD where the content file has nothing. For projects with private: true, show "private repo, walkthrough on request" and no code link.
```

**Done when:** every slug in the content file builds as a page, and an unknown slug returns the 404 page.

### Phase 5: Technical figures

```text
Read AGENTS.md and Phase 5 of PLAN.md. Use the minimalist-ui skill.
Plan first, five bullets.
Create three server-component SVG figures in components/figures, each with a FIG.0N label in monospace, 1px gray strokes, square nodes, no colour, and a viewBox that stays readable at 375px:
1. FIG.01 College ERP resume ingestor: Student upload -> Nginx -> Express API -> Redis -> ingestor worker -> per-job ATS score -> PostgreSQL -> dashboard.
2. FIG.02 Excalidraw clone event path: Browser A -> WebSocket server (authenticate, check room access, validate message) -> broadcast to room -> Browser B, with a side branch to Prisma and PostgreSQL for persistence.
3. FIG.03 Pulse Check pipeline, labelled PLANNED: Scheduler -> Redis queue -> worker (HTTP check, measure latency) -> PostgreSQL -> API -> dashboard, with a branch from the worker to notifications on failure.
Add an accessible title and description to each SVG, and place each on its case-study page.
```

**Done when:** all three figures render in light and dark mode without clipping on mobile. Before publishing, confirm the exact role of Redis in the ERP ingestor (queue, cache, or something else) so the figure label is true.

### Phase 6: About, Notes and Resume

```text
Read AGENTS.md and Phase 6 of PLAN.md. Use the minimalist-ui skill.
Plan first, five bullets.
Build /about: short bio (B.Tech in Computer Science and Engineering, expected 2026 per the old resume, now graduated September 2026), skills grouped by area from content/skills.ts, one square grayscale portrait, and the Coding Club group leader role.
Build /notes as a list of topics I am learning, each with status "writing up soon": how Node.js handles work on a single thread, concurrency versus parallelism, why a VPS lists cores, queues and Redis, microservices trade-offs. Do not write the articles.
Add a resume link pointing to /resume.pdf in public/.
```

**Done when:** /about, /notes and the resume link work, and you have put your updated `resume.pdf` in `public/`. The old resume lists the degree as expected 2026, so refresh it before uploading.

### Phase 7: Motion and responsive polish

```text
Read AGENTS.md and Phase 7 of PLAN.md. Use the minimalist-ui skill.
Plan first, five bullets.
Add one client component, Reveal, using IntersectionObserver: opacity 0 to 1 and a 4px rise over 200 ms, with a stagger of at most 40 ms, applied to section blocks and grid cells. Add 150 ms hover states for links and grid borders. Add a square 1px focus outline for keyboard users. Disable all of it under prefers-reduced-motion.
Check 375px, 768px and 1440px and fix overflow or cramped spacing. No new dependencies.
```

**Done when:** no horizontal scroll at 375px, tab order is sensible, and turning on reduced motion in your OS removes every animation.

### Phase 8: SEO, performance and accessibility

```text
Read AGENTS.md and Phase 8 of PLAN.md.
Plan first, five bullets.
Add per-page metadata with the Next.js Metadata API, canonical URLs, app/sitemap.ts, app/robots.ts, a monochrome Open Graph image with next/og, and JSON-LD of type Person on the home page. Make sure every image has alt text, headings are in order, and colour contrast meets WCAG AA in both themes. Report the production bundle size per route from the build output.
```

**Done when:** you run Lighthouse on the production build yourself and record the scores. The target is 95 or higher in all four categories, but treat that as a goal until you have measured it.

### Phase 9: Tests and deploy

```text
Read AGENTS.md and Phase 9 of PLAN.md.
Plan first, five bullets.
Add Vitest. Write tests for the Zod content schemas, for the rule that a placeholder metric always renders the [placeholder] tag, and for the rule that every featured project has a slug that builds. Add a pnpm test script and document it in README.md, together with setup, scripts, structure and the content-editing guide.
```

Then deploy it yourself:

1. Push `next-rebuild` and open the Vercel preview. In the project settings, check that the framework preset is Next.js.
2. Click through every page on your phone and a laptop, in both themes.
3. Merge to `main`, confirm devbuku.vercel.app serves the new site, and keep the `v1-static` tag as your rollback.

**Done when:** `pnpm test`, `pnpm lint` and `pnpm build` pass and the live URL matches the preview.

## Open items and time-boxing

Your December roadmap makes Pulse Check and the Excalidraw clone the P0 work, so keep this site to about one phase per day in the 1:00 to 2:30 PM light-learning block. If time slips, ship after Phase 4 plus the Phase 9 deploy steps, then add figures, polish and SEO afterwards.

| What I need from you | Needed by | Why |
| --- | --- | --- |
| rtcamern benchmark numbers | Phase 2 | They become its measured metrics |
| Pulse Check and exbb repo and demo links | Phase 2 | Links stay TBD until they exist |
| Your role on the College ERP ingestor, and what Redis does there | Phases 2 and 5 | The case study and FIG.01 must be accurate |
| Portrait photo | Phase 6 | One grayscale square crop |
| Updated resume.pdf | Phase 6 | The old one lists your degree as expected 2026 |
| Confirmation of the featured set | Before Phase 2 | Decides the grid on the home page |

The blog is out of scope here. When you are ready, it adds an `app/blog` route with MDX posts and route handlers, and nothing in Phases 0 to 9 needs to change for it.
