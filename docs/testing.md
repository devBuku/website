# Testing

Three layers check different things. Unit tests prove one function or schema
behaves correctly, integration tests prove the route handlers and the proxy work
with the real helpers, and end-to-end tests prove the built site works in a real
browser.

| Layer | Tool | Where | What it proves |
| --- | --- | --- | --- |
| Unit | Vitest, `node` | `tests/*.test.ts` | Schemas, API helpers and the limiter on their own. |
| Component | Vitest, `jsdom` + React Testing Library | `tests/components/*.test.tsx` | The rendered fallbacks and cards, including what they must not show. |
| Integration | Vitest, `node` | `tests/integration/*.test.ts` | Route handlers, the catch-all and the proxy called directly with `Request` objects. |
| End to end | Playwright + Chromium | `tests/e2e/*.spec.ts` | The production build over HTTP: rendering, status codes, theme, layout and rate limiting. |

## Commands

```bash
pnpm test             # unit, component and integration tests
pnpm test:watch       # the same suite in watch mode
pnpm test:coverage    # the suite plus the coverage gate
pnpm test:e2e         # build, start on :3100 and run Playwright
```

`pnpm test:e2e` owns its server. It runs `pnpm build && PORT=3100 pnpm start`
with `RATE_LIMIT_MAX=5` and `RATE_LIMIT_WINDOW_MS=3000`, so the burst test can
block and recover in a few seconds. The config forces one worker because the
limiter lives in process memory; parallel workers would share the same count.

## What is mocked, and why

Nothing from this codebase is mocked. The tests import the real schemas,
helpers, route handlers, proxy and components.

- **The clock** is faked with `vi.useFakeTimers()` only for the limiter, so its
  window can advance without a real wait.
- **jsdom** is selected per file with `// @vitest-environment jsdom`. Everything
  else runs in the default `node` environment.
- **`console.error`** is spied on in the error-boundary tests to assert that the
  thrown message never reaches the log, and to keep expected output quiet.
- **The network** is real in Playwright. The suite starts the production build
  and uses Chromium, so server rendering, headers and status codes are the same
  ones a visitor gets.

The site makes no outbound network calls, so there is nothing else to isolate.

## Coverage

`pnpm test:coverage` limits coverage to `src/lib/api/**` and
`src/lib/rate-limit.ts`, with an 80 percent line threshold. It is deliberately
not a whole-project target: content files and pages are covered by the
integration and browser tests instead.

Coverage shows which lines ran. It does not show whether the assertions were
meaningful. To check that, pick a test, break the code on purpose, confirm the
test fails, then restore the code. Three examples from Phase 10A:

1. Changing the `Retry-After` clamp in `rateLimited` made the positive-integer
   assertion fail.
2. Changing `count <= max` to `count < max` in the limiter made the allow/block
   tests fail.
3. Inverting the JSON content-type check in `parseJsonBody` made the 415 test
   fail, along with the valid-body tests.

## Notes

- Next 16.3 renamed the error-boundary recovery prop from `reset` to `retry`.
  `src/app/error.tsx` uses `retry`, and the component test calls the real prop.
- Component files call `cleanup()` after each test because the Vitest `globals`
  option is off, so React Testing Library cannot register its own cleanup.
- The proxy's exported `matcher` is `/api/:path*`. The proxy test asserts that
  value, which is what prevents non-API paths from reaching the limiter at all.
