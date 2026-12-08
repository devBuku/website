# Portfolio Website: Build Plan for opencode

Dec 5, 2026 · @Shubhayan Bagchi

## Overview

This plan rebuilds devbuku.vercel.app as a fast, square-edged, monochrome Next.js portfolio. It is split into twelve small phases, with Phases 9 and 10 each run in parts, so a free DeepSeek model in opencode can finish each one without losing context.

Your current site is static HTML, CSS and JS (github.com/devBuku/website, last updated October 2026) with a theme toggle and a Kolkata local-time line. Its project list becomes the seed content, and the old version is tagged `v1-static` before anything changes.

| Decision  | Choice                                                                           | Reason                                                     |
| --------- | -------------------------------------------------------------------------------- | ---------------------------------------------------------- |
| Framework | Next.js App Router, TypeScript, server components by default                     | SSR and SEO now, route handlers for the blog later         |
| Styling   | Tailwind CSS with design tokens as CSS variables                                 | One place to control the palette, borders and spacing      |
| Content   | Typed TS data files validated with Zod; MDX for the blog later                   | No backend needed yet, and bad data fails the build        |
| Motion    | CSS transitions plus one small IntersectionObserver reveal; no animation library | Keeps the page light and the motion fast                   |
| Icons     | Hand-written inline SVG                                                          | The minimalist-ui skill bans Lucide, Feather and Heroicons |
| Hosting   | Vercel, same project as devbuku.vercel.app, built on branch `next-rebuild`       | Preview deploy first, merge to main when it is ready       |
| Backend   | None in this plan                                                                | Blog comes later under `app/blog`                          |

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
- Content lives in content/\*.ts and is validated with Zod. Components never hard-code project facts.
- Never invent facts, numbers, links or dates. Unknown values are marked placeholder: true and rendered as TBD.
- Do not add a dependency without asking first.

## Workflow

- Work on one phase of PLAN.md per session and touch only files that phase needs.
- Before finishing, run lint, typecheck and build. All three must pass.
- Do not run git commit, git push, git merge, git rebase or git reset. At the end, suggest a one-line commit message. I commit after reading the diff.
- End every session with: files changed, commands run and their results, anything unfinished.
```

Working rules for a free DeepSeek model. I have not checked its exact context limit, so these assume a modest one.

- Paste one phase at a time, never the whole plan. Open a fresh session per phase.
- Name the skill in each prompt, because it only runs when called by name.
- Ask for a five-bullet plan first, and approve it before any code is written.
- Read the diff before each commit. If the agent starts looping or rewriting files it was not asked to touch, stop, `git restore` the files, and restart the session.

### Git and GitHub workflow

You do all the git work yourself, as the updated `AGENTS.md` says. That keeps you reading every diff, which fits your roadmap rule about not copying blindly.

| Branch             | Purpose                                                                          |
| ------------------ | -------------------------------------------------------------------------------- |
| `main`             | What Vercel serves at devbuku.vercel.app. It changes only through a pull request |
| `next-rebuild`     | Integration branch for the whole rebuild                                         |
| `phase/<n>-<name>` | One short-lived branch per phase, for example `phase/1-design-tokens`            |

Once, after Setup step 1, publish the tag and the integration branch, and make sure `package.json` has a `typecheck` script, which `create-next-app` does not add. Use `"typecheck": "tsc --noEmit"`.

```bash
git push origin v1-static
git push -u origin next-rebuild
```

For every phase, run this loop.

```bash
git switch next-rebuild && git pull
git switch -c phase/1-design-tokens
# run the agent for the phase, then read what it changed
git status
git diff
pnpm lint && pnpm typecheck && pnpm build
git add -A
git diff --staged                      # last look before committing
git commit -m "feat: design tokens and layout shell"
git push -u origin phase/1-design-tokens
```

Then on GitHub open a pull request from the phase branch into `next-rebuild`, wait for the Vercel preview to build, open it, and squash-merge so each phase is one clean commit. Delete the branch, then run `git switch next-rebuild && git pull` before starting the next phase.

Commit message prefixes: `feat` for new behaviour, `fix` for a bug, `test` for tests, `docs` for documentation, `refactor` for a change with no behaviour change, and `chore` for tooling. Write the rest in the present tense, for example `feat: add projects index`.

Never commit `.env` files, `node_modules` or `.next`. Commit a `.env.example` that lists variable names only. If a secret is ever committed, rotate it, because deleting the file does not remove it from history.

When the rebuild is finished, release it.

```bash
# On GitHub: open a pull request from next-rebuild into main, wait for the preview check,
# then merge it with Create a merge commit so the phase history stays visible.
git switch main && git pull
git tag v2.0.0 && git push origin v2.0.0
```

If you want a guard rail, turn on the setting that requires a pull request before merging into `main` in the repository's branch protection settings.

| Situation                                       | What to do                                                                  |
| ----------------------------------------------- | --------------------------------------------------------------------------- |
| Edited a file and want it back                  | `git restore <file>`                                                        |
| Staged the wrong file                           | `git restore --staged <file>`                                               |
| Last commit is not pushed yet and needs redoing | `git reset --soft HEAD~1`, then commit again                                |
| Pushed a bad commit to your phase branch        | `git revert <sha>` and push, or fix forward                                 |
| A bad merge reached `main`                      | `git revert -m 1 <merge-sha>`, or promote the previous deployment in Vercel |

Force-push only your own phase branch, with `git push --force-with-lease`, and never `main` or `next-rebuild`.

## Content for the agent

The agent must only use facts from this section. Everything marked TBD stays marked TBD in the UI.

| Project                 | Type and status                            | What it is                                                                                                                    | Stack                                                                                                                      | Links                                                                                    |
| ----------------------- | ------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------- |
| Pulse Check             | Personal, starting December                | Website uptime monitor: add a site, scheduled HTTP checks, status and latency history, dashboard, failure and recovery alerts | Node.js, TypeScript, PostgreSQL, Redis worker (confirm frontend and queue library)                                         | Repo TBD, demo TBD                                                                       |
| Excalidraw clone (exbb) | Personal, in progress                      | Shared drawing whiteboard with rooms, auth and real-time collaboration, built as a Turborepo monorepo                         | Next.js, HTTP backend, WebSocket server, Prisma, PostgreSQL, Turborepo                                                     | github.com/devBuku/exbb, demo TBD                                                        |
| rtcamern                | Personal, done                             | Real-time chat with sign-in, instant messaging, online status, photo and video sharing                                        | React 19, Vite, TypeScript, Tailwind, Express 5, Socket.IO, MongoDB, Clerk, Multer, ImageKit, Docker                       | Live: rtcamern.onrender.com, docs and code on GitHub (free host, first load can be slow) |
| Swarlipi                | Hackathon team, SIH 2023 national finalist | Turns a video into another language: transcribe, translate, re-voice, re-sync                                                 | Python, Flask, Whisper, Google Translate API, gTTS, pydub, moviepy                                                         | github.com/devBuku/swarlipi-full-project-demo                                            |
| College ERP             | Final-year team of 5, private              | Admissions, exams, attendance, fees, library and a resume ingestor that scores student resumes against each job listing       | PostgreSQL, Express, React, Node.js, Redis, Prisma, Docker, Nginx, TypeScript, Tailwind, Zustand, TanStack Query, Zod, JWT | Private repo, walkthrough on request                                                     |

More, shown as a compact list: VagDevi.ai (college tech fest winner, React, Flask, Gemini API, MongoDB), Quickbute (food ordering with Stripe), Uber clone (in progress), Omegle clone (in progress), random-walk (C, SDL2, POSIX threads).

College ERP case study facts, from your resume and message. You wrote the library, exams and results, and dashboard reporting APIs, plus JWT role-based access. Your note says Redis powers an ingestor that scores uploaded student resumes against each listed job, with Nginx as the reverse proxy. Your role on the ingestor itself is TBD, since the old resume does not list it, so confirm it before it goes on the site.

### Metrics policy

Every metric is an object with `label`, `value`, `unit` and `status`, where status is either `measured` or `placeholder`. A placeholder renders in muted gray with a visible `[placeholder]` tag so nobody mistakes it for a measurement, which matches your own roadmap rule to include measurable claims only when measured.

| Project               | Metric examples                                                              | Status for now                 |
| --------------------- | ---------------------------------------------------------------------------- | ------------------------------ |
| rtcamern              | Your benchmark numbers (send them to me or paste them into the content file) | Measured once you provide them |
| Pulse Check           | Check interval, p95 check latency, checks per minute handled by one worker   | Placeholder until measured     |
| Excalidraw clone      | Message fan-out latency, concurrent users per room                           | Placeholder until measured     |
| College ERP, Swarlipi | No metrics yet                                                               | Omit rather than invent        |

### Reference ceilings from public benchmarks

These are other people's numbers on their hardware, so treat them as hypotheses to test, not as claims for the site. None of them may appear as your own measurement.

| Technology                                               | Published figure                                                                                                                                                                                                                                                  | Conditions and caveats                                                                                                                                                            | Source                                                                                                                                                                                   |
| -------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Socket.IO (rtcamern, and exbb if it uses Socket.IO)      | About 30,000 clients each receiving a 1 KB message every second from one Node process, which sat at 100% CPU. Heap was about 1.5 GB                                                                                                                               | One 4-core, 8 GB AWS c5a.xlarge, secure WebSockets behind a load balancer, 15-minute test. Overall machine CPU was only about 35% because one Node process uses one core          | [benchmark repo](https://github.com/ezioda004/benchmark-socketio-uwebsockets)                                                                                                            |
| Socket.IO, OS limits                                     | Stalls near 1,000 connections at the default open-files limit of 1,024, and near 28,000 at the default local-port range. Tuned, about 55,000 per incoming IP                                                                                                      | From Socket.IO's own guide. The port limit matters mostly for a single load-test machine                                                                                          | [Socket.IO docs](https://socket.io/docs/v4/performance-tuning/)                                                                                                                          |
| Socket.IO, rule of thumb                                 | 10,000 to 30,000 concurrent connections per instance                                                                                                                                                                                                              | A rough claim from a vendor that sells a competing service, not a measurement                                                                                                     | [Ably](https://ably.com/topic/scaling-socketio)                                                                                                                                          |
| Plain WebSocket server (uWebSockets)                     | About 120,000 clients at roughly 70% Node CPU, about 150,000 at full CPU. The author reports about 5x Socket.IO                                                                                                                                                   | Same test and machine. Your roadmap does not name the WebSocket library for exbb, and the common `ws` package was not measured there                                              | [benchmark repo](https://github.com/ezioda004/benchmark-socketio-uwebsockets)                                                                                                            |
| Redis (ERP, Pulse Check)                                 | Without pipelining the docs example shows SET at 180,180 and LPUSH at 188,323 requests per second. With a pipeline of 16 on a MacBook Air 11 inch: SET 1.54 million, GET 1.81 million per second. About 50,000 queries per second held at over 60,000 connections | redis-benchmark on the docs authors' machines. Commands run on one thread, and the docs warn against extrapolating from these numbers                                             | [Redis docs](https://redis.io/docs/latest/operate/oss_and_stack/management/optimization/benchmarks/)                                                                                     |
| BullMQ on Node 24 (only if your queue library is BullMQ) | At concurrency 100: 30,102 jobs per second processed over 50,000 jobs, 34,176 over 100,000, about 11,100 when each job does CPU work, and 45,290 added per second in bulk                                                                                         | MacBook Pro M2 Pro with Redis in local Docker. The authors say real Redis latency and dedicated workers will change it                                                            | [BullMQ article](https://bullmq.io/articles/benchmarks/bunjs-vs-nodejs/)                                                                                                                 |
| PostgreSQL (ERP, exbb, Pulse Check)                      | Default `max_connections` is 100                                                                                                                                                                                                                                  | Each connection is a separate OS process. A pooler such as PgBouncer lets thousands of clients share a small pool; one managed-database doc cites up to 10,000 client connections | [Snowflake guide](https://www.snowflake.com/en/developers/postgres/connection-management/), [Selectel docs](https://docs.selectel.ru/en/managed-databases/postgresql/connection-pooler/) |
| Express HTTP, MongoDB                                    | No figure                                                                                                                                                                                                                                                         | I did not find a source I would trust, so measure these yourself                                                                                                                  | None                                                                                                                                                                                     |

For Pulse Check, the work is mostly waiting on other sites, so a worker's ceiling is roughly its concurrency divided by the average check time. For example, 100 concurrent checks at 500 ms each is about 200 checks per second, which at a 60-second interval covers about 12,000 monitors. That is my arithmetic, an upper bound before database writes and network limits.

To get real numbers for the site, load-test rtcamern on your own VPS with Artillery or a client script, as the Socket.IO load-testing guide describes, and record cores, RAM, connections held and p95 message latency next to each result. The same table then answers why a VPS lists its cores.

## Design spec

The page structure comes from laravel.com, and the look comes from the minimalist-ui skill plus your own rules: sharp square edges, monochrome, gray lines, subtle fast motion, light weight.

| Laravel pattern                  | How it is used here                                                                                                                                                                             |
| -------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| One-sentence hero with two links | Name, one line about backend and fullstack work, links to Projects and Resume                                                                                                                   |
| Numbered feature list, 01 to 06  | "What I work on": numbered rows such as HTTP backends and auth, real-time with WebSockets, queues and Redis, databases, testing, deployment. Each row carries a status label, using or learning |
| "FIG.01" technical figures       | Inline SVG diagrams with a FIG label: ERP resume ingestor, Excalidraw event path, Pulse Check pipeline (labelled planned until built)                                                           |
| Large metric callouts            | Project metrics in a row, with the placeholder tag where unmeasured                                                                                                                             |
| Writing list                     | Notes and blog index, hidden until there is a first post                                                                                                                                        |
| Multi-column footer              | Pages, Elsewhere (GitHub, LinkedIn), Contact                                                                                                                                                    |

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

### Phase 9: Error handling and abuse protection

The site has almost no server code today, so this phase adds a small shared layer that the future blog routes will reuse. It runs in three parts, each in its own session.

One limit to understand first: counters kept in a serverless function's memory are per instance and reset on cold starts, so the limiter in your code only slows casual spam. Real enforcement belongs at the platform. Vercel's current docs say WAF rate limiting is available on all plans, and a Hobby project gets one rate-limit rule within its three custom firewall rules, using a fixed window. Part 9C sets that up. One community report describes the dashboard asking for a Pro upgrade when the action is 429, which Vercel staff could not reproduce, so check that when you get there.

Every problem the server reports follows this table. All JSON errors share one body shape: `{ "error": { "code": "...", "message": "..." } }`. Next.js already answers an unsupported method with a bare 405, and the plan replaces that with the JSON shape.

| Situation                           | Status | Code                     | Notes                                           |
| ----------------------------------- | ------ | ------------------------ | ----------------------------------------------- |
| Unknown page URL                    | 404    | none                     | Styled HTML not-found page                      |
| Unknown `/api/` path                | 404    | `not_found`              | JSON, any method                                |
| Wrong HTTP method                   | 405    | `method_not_allowed`     | Sets the `Allow` header                         |
| Malformed JSON or failed validation | 400    | `bad_request`            | Field names only, no stack                      |
| Wrong `Content-Type`                | 415    | `unsupported_media_type` |                                                 |
| Body over the size limit            | 413    | `payload_too_large`      | Default limit 10 KB                             |
| Too many requests                   | 429    | `rate_limited`           | Sets `Retry-After` in whole seconds             |
| Unexpected failure                  | 500    | `internal_error`         | Generic message; details only in the server log |

#### 9A: Pages and error boundaries

```text
Read AGENTS.md and Phase 9A of PLAN.md. Use the minimalist-ui skill.
Plan first, five bullets.
1. Create app/not-found.tsx in the site style: square, a monospace 404, one line saying the page does not exist, and a link home.
2. Create app/error.tsx as a client component with a Try again button that calls reset(). It must never print error.message or the stack. Log error.digest to the console only.
3. Create app/global-error.tsx with its own html and body, minimal markup, using the same tokens.
4. In /projects/[slug], export dynamicParams = false and call notFound() when the slug is missing from content, so unknown slugs return 404 without rendering.
5. In next.config.ts add headers: X-Content-Type-Options nosniff, Referrer-Policy strict-origin-when-cross-origin, X-Frame-Options DENY, and a minimal Permissions-Policy. Do not add a Content-Security-Policy.
6. Update app/robots.ts to disallow /api/.
No new dependencies.
```

**Done when:** `curl -i localhost:3000/anything-random` shows status 404 and the styled page, an unknown project slug also returns 404, and `error.tsx` hides the message when a page throws (use a temporary throwing page, then delete it). `global-error.tsx` only appears in a production build, so check it with `pnpm build` and `pnpm start`.

#### 9B: API layer and rate limiting

```text
Read AGENTS.md and Phase 9B of PLAN.md.
Plan first, five bullets.
Create lib/api/errors.ts with helpers badRequest, apiNotFound, methodNotAllowed, payloadTooLarge, unsupportedMediaType, rateLimited and internalError. Each returns JSON in the shape { error: { code, message } } with the status from the table in PLAN.md and Cache-Control: no-store. methodNotAllowed sets Allow. rateLimited sets Retry-After in whole seconds.
Create lib/api/body.ts with parseJsonBody(request, zodSchema, maxBytes = 10_000). It rejects a wrong Content-Type with 415, a body over the limit with 413 (check Content-Length and the real length), invalid JSON with 400, and schema failures with 400 listing field names only.
Create lib/api/handler.ts with withErrorHandling(handler). It catches anything thrown, writes one JSON log line (method, path, error name) with console.error, and returns internalError() with no details.
Create lib/rate-limit.ts: a fixed-window limiter keyed by string. Read max and window length from RATE_LIMIT_MAX and RATE_LIMIT_WINDOW_MS, defaulting to 60 requests per 60 seconds, and fall back to the defaults if a value is missing or not a number. Remove expired entries so memory cannot grow without bound. Make the clock injectable for tests.
Create app/api/health/route.ts: GET returns { status: "ok" }. Every other method returns methodNotAllowed with Allow: GET.
Create app/api/[...path]/route.ts that returns apiNotFound for every method.
Add the request-interception file for the installed Next.js version: middleware.ts, or proxy.ts if that version renamed it, so check that version's docs. For paths starting with /api/, take the client IP from the first entry of x-forwarded-for (fallback "unknown"), call the limiter, and return rateLimited() when it is exceeded.
Never log request bodies, cookies or authorization headers. No new dependencies.
```

**Done when:** these checks give the expected results on the dev server.

```bash
curl -i localhost:3000/api/health          # 200 and JSON
curl -i -X POST localhost:3000/api/health  # 405 with Allow: GET
curl -i localhost:3000/api/nope            # 404 and JSON
for i in $(seq 1 80); do curl -s -o /dev/null -w "%{http_code}\n" localhost:3000/api/health; done | sort | uniq -c
```

The last command should print a count of 200s followed by 429s, and a request after the window passes should return 200 again. Then append these lines to `AGENTS.md`:

```markdown
## API routes

- Wrap every route handler in withErrorHandling and return errors only through lib/api/errors.
- Validate every input with Zod. Parse bodies with parseJsonBody. Never trust path, query, header or body values.
- Never return stack traces, internal messages or database errors to the client.
- Never log request bodies, cookies or authorization headers.
```

#### 9C: Platform rule on Vercel (you)

1. Deploy a preview, open the project in Vercel, choose Firewall in the sidebar, and add a rate-limit rule for paths starting with `/api/`, using the fixed window and the 429 action. Start with 100 requests per minute per IP. That number is my suggestion, not a Vercel recommendation.
2. Run the same curl loop against the preview URL and confirm 429s appear. Check the Firewall traffic view to see the denied requests.
3. Vercel bills rate limiting by allowed requests, so read its usage and pricing note before you switch the rule on.

A Redis-backed limiter that works across instances is a good later exercise and ties into Pulse Check, but only after the P0 work is done.

Sources: [Vercel WAF rate limiting](https://vercel.com/docs/vercel-firewall/vercel-waf/rate-limiting), [community report on the 429 prompt](https://community.vercel.com/t/hobby-firewall-selecting-429-opens-pro-upgrade-despite-documented-allowance/50801), [Next.js route handlers](https://nextjs.org/docs/app/getting-started/route-handlers), [Next.js not-found](https://nextjs.org/docs/app/api-reference/file-conventions/not-found).

### Phase 10: Tests

The goal is that every behaviour this plan promises can be re-checked with one command, so you stop re-testing by hand. There are three layers.

| Layer       | Tool       | What it checks                                                                             | Where it lives                     |
| ----------- | ---------- | ------------------------------------------------------------------------------------------ | ---------------------------------- |
| Unit        | Vitest     | One function or schema on its own                                                          | Next to the source, as `*.test.ts` |
| Integration | Vitest     | Route handlers, the request-interception file and components working with the real helpers | `tests/integration`                |
| End to end  | Playwright | The built site in a real browser                                                           | `tests/e2e`                        |

What to mock: nothing from your own code. Fake only the clock, using Vitest fake timers, so the rate limiter can be tested without waiting. Pass environment values in explicitly. Mock `next/navigation` only where a component needs the router. The site makes no network calls, so there is nothing else to isolate.

Your roadmap says to implement before copying, so write three rate-limiter tests yourself first: it allows up to the maximum, it blocks the next request, and it allows again after the window. Then let the agent write the rest.

#### 10A: Setup and unit tests

```text
Read AGENTS.md and Phase 10A of PLAN.md.
Plan first, five bullets.
You may add these dev dependencies and nothing else: vitest, @vitest/coverage-v8, @vitejs/plugin-react, jsdom, @testing-library/react, @testing-library/jest-dom.
Configure Vitest so the @/ alias works, the default environment is node, and component test files opt in to jsdom with a "// @vitest-environment jsdom" comment. Add scripts test, test:watch and test:coverage.
Write these unit tests. Each test name states the behaviour it checks.
Content schemas:
- accepts a valid project
- rejects a project with a missing slug, an invalid URL or an unknown kind
- rejects a metric whose status is not measured or placeholder
- every slug is unique
- every featured project has a summary and either a link or private: true
- a private project has no code link
API helpers:
- each error helper returns the right status, the JSON shape and Cache-Control: no-store
- methodNotAllowed sets Allow, and rateLimited sets Retry-After as a positive integer
- parseJsonBody returns 415 for text/plain, 413 for a body over the limit, 400 for invalid JSON, 400 with field names for a schema failure, and the parsed data when valid
- withErrorHandling turns a thrown Error into a 500 whose body does not contain the error message
Rate limiter, using vi.useFakeTimers:
- allows max requests inside a window and blocks the next one
- allows requests again after the window passes
- tracks different keys independently
- removes expired entries
- uses the defaults when the environment values are missing or not numbers
Guard tests that read the source files under src/:
- no rounded- classes other than rounded-none, no shadow- classes, no gradient classes
- no imports from lucide-react, feather or heroicons, and no Inter or Roboto fonts
Rules: arrange, act, assert, one behaviour per test. No snapshot tests of whole pages. Do not test Next.js or Tailwind themselves.
Set a coverage threshold of 80 percent of lines for lib/api and lib/rate-limit only, with no global threshold.
Finally pick three of the tests, break the code on purpose, show that the test fails, then restore the code.
```

**Done when:** `pnpm test` passes, the three deliberate breakages each made a test fail, and you can say what coverage does and does not prove. It shows which lines ran, not whether the assertions were meaningful.

#### 10B: Integration and component tests

```text
Read AGENTS.md and Phase 10B of PLAN.md.
Plan first, five bullets.
Add tests/integration. Call route handlers directly with new Request(url, init) and assert on the Response.
- GET /api/health returns 200, JSON { status: "ok" } and Cache-Control: no-store.
- POST, PUT, PATCH and DELETE on /api/health return 405 with Allow: GET and the JSON error shape.
- Every method on the catch-all route returns the JSON 404 for /api/nope and /api/a/b/c.
- Interception file, with RATE_LIMIT_MAX=3: the fourth request from the same x-forwarded-for returns 429 with a positive Retry-After. A different IP is still allowed. A path outside /api/ is never limited. A missing x-forwarded-for uses the fallback key without throwing.
Add component tests with jsdom:
- the not-found page contains a link to /
- error.tsx given an error whose message is SECRET-DETAIL never shows that text, and clicking Try again calls reset once
- the metric component shows the [placeholder] tag for status placeholder and not for measured
- a private project card shows no code link
No new dependencies.
```

**Done when:** `pnpm test` passes with every bullet covered, and you can explain what stayed real in these tests and why.

#### 10C: End-to-end tests and test docs

```text
Read AGENTS.md and Phase 10C of PLAN.md.
Plan first, five bullets.
You may add @playwright/test as a dev dependency and install Chromium only.
Configure Playwright to start the built site with pnpm build && pnpm start on port 3100, with RATE_LIMIT_MAX=5 and RATE_LIMIT_WINDOW_MS=3000. Add the script test:e2e. Put tests in tests/e2e.
1. Home: the h1 is visible, the nav reaches /projects and /about, and the console shows no errors.
2. Server rendering: with JavaScript disabled the home page still shows the h1 and the featured project titles, and the document title is set.
3. /projects/<a real slug> returns 200. /projects/does-not-exist returns 404 and shows the styled not-found page.
4. Probing: /wp-admin, /.env and /.git/config return 404 and never file contents. /api/nope returns a JSON 404. Check status codes with the request fixture, not only visible text.
5. Spam: send 10 rapid requests to /api/health. At least one returns 429 with Retry-After. After 3.5 seconds a request returns 200 again.
6. Theme: choosing dark persists after a reload.
7. At a 375px viewport there is no horizontal scroll on /, /projects and /about.
8. /resume.pdf returns 200 with content type application/pdf.
Then write docs/testing.md covering the three layers, the commands, what is mocked and why, and what coverage means here. Link it from README.md.
```

**Done when:** `pnpm test` and `pnpm test:e2e` both pass, and you can explain unit, integration and end-to-end tests, and what should be mocked and what should stay real, without looking at the docs.

### Phase 11: Deploy

Deploy it yourself, after Phases 9 and 10 pass. Use the Git and GitHub workflow section for the merge and the release tag.

1. Push `next-rebuild` and open the Vercel preview. In the project settings, check that the framework preset is Next.js.
2. Click through every page on your phone and a laptop, in both themes.
3. Merge to `main`, confirm devbuku.vercel.app serves the new site, and keep the `v1-static` tag as your rollback.

**Done when:** `pnpm test`, `pnpm test:e2e`, `pnpm lint` and `pnpm build` pass, the Phase 9B curl checks give the same results on the live URL, and the live URL matches the preview.

## Open items and time-boxing

Your December roadmap makes Pulse Check and the Excalidraw clone the P0 work, so keep this site to about one phase per day in the 1:00 to 2:30 PM light-learning block. If time slips, ship after Phase 4 plus the Phase 11 deploy steps, then add figures, polish, SEO, error handling and tests afterwards. Do not leave Phases 9 and 10 for long, because they are what make the site safe to leave running.

| What I need from you                                             | Needed by      | Why                                            |
| ---------------------------------------------------------------- | -------------- | ---------------------------------------------- |
| rtcamern benchmark numbers                                       | Phase 2        | They become its measured metrics               |
| Pulse Check and exbb repo and demo links                         | Phase 2        | Links stay TBD until they exist                |
| Your role on the College ERP ingestor, and what Redis does there | Phases 2 and 5 | The case study and FIG.01 must be accurate     |
| Portrait photo                                                   | Phase 6        | One grayscale square crop                      |
| Updated resume.pdf                                               | Phase 6        | The old one lists your degree as expected 2026 |
| Confirmation of the featured set                                 | Before Phase 2 | Decides the grid on the home page              |

The blog is out of scope here. When you are ready, it adds an `app/blog` route with MDX posts and route handlers, and nothing in Phases 0 to 11 needs to change for it. New route handlers should reuse the Phase 9 helpers.
