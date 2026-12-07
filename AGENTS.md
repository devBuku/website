<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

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
- Commit your work at the end of each task with a conventional message on the current branch. Never push, merge, rebase or force-push; I do that.

## API routes
- Wrap every route handler in withErrorHandling and return errors only through lib/api/errors.
- Validate every input with Zod. Parse bodies with parseJsonBody. Never trust path, query, header or body values.
- Never return stack traces, internal messages or database errors to the client.
- Never log request bodies, cookies or authorization headers.
