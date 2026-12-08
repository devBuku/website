import { expect, test } from "@playwright/test";
import { projects } from "../../src/content/projects";
import { site } from "../../src/content/site";

const featured = projects.filter((project) => project.featured);
const realSlug = projects[0].slug;

test("home shows the h1, reaches the nav pages and logs no errors", async ({
  page,
}) => {
  const errors: string[] = [];

  page.on("console", (message) => {
    if (message.type() === "error") {
      errors.push(message.text());
    }
  });
  page.on("pageerror", (error) => errors.push(error.message));

  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(site.name);

  const nav = page.getByRole("navigation", { name: "Primary" });

  await nav.getByRole("link", { name: "Projects" }).click();
  await expect(page).toHaveURL(/\/projects$/);
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();

  await page
    .getByRole("navigation", { name: "Primary" })
    .getByRole("link", { name: "About" })
    .click();
  await expect(page).toHaveURL(/\/about$/);
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();

  expect(errors).toEqual([]);
});

test("server rendering keeps the h1 and featured titles without JavaScript", async ({
  browser,
}) => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  const page = await context.newPage();

  await page.goto("/");

  await expect(page.getByRole("heading", { level: 1 })).toHaveText(site.name);

  for (const project of featured) {
    await expect(
      page.getByRole("link", { name: project.title, exact: true }),
    ).toBeVisible();
  }

  await expect(page).toHaveTitle(site.title);

  await context.close();
});

test("a real project is 200 and an unknown slug shows the styled 404", async ({
  page,
}) => {
  const response = await page.goto(`/projects/${realSlug}`);

  expect(response?.status()).toBe(200);
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();

  const missing = await page.goto("/projects/does-not-exist");

  expect(missing?.status()).toBe(404);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "This page does not exist.",
  );
});

test("probing paths return 404 without file contents", async ({ request }) => {
  for (const path of ["/wp-admin", "/.env", "/.git/config"]) {
    const response = await request.get(path);
    const body = await response.text();

    expect(response.status()).toBe(404);
    expect(body).not.toContain("[core]");
    expect(body).not.toContain("DATABASE_URL");
    expect(body).not.toContain("root:");
  }

  const api = await request.get("/api/nope");

  expect(api.status()).toBe(404);
  expect(await api.json()).toEqual({
    error: { code: "not_found", message: expect.any(String) },
  });
});

test("a burst of API requests is rate limited and recovers", async ({
  request,
}) => {
  const headers = { "x-forwarded-for": "203.0.113.77" };
  let blockedStatus = 0;
  let retryAfter = "";

  for (let index = 0; index < 10; index += 1) {
    const response = await request.get("/api/health", { headers });

    if (response.status() === 429) {
      blockedStatus = response.status();
      retryAfter = response.headers()["retry-after"] ?? "";
    }
  }

  expect(blockedStatus).toBe(429);
  expect(Number(retryAfter)).toBeGreaterThan(0);

  await new Promise((resolve) => setTimeout(resolve, 3500));

  const recovered = await request.get("/api/health", { headers });

  expect(recovered.status()).toBe(200);
});

test("the dark theme persists across a reload", async ({ page }) => {
  await page.goto("/");
  await page.evaluate(() => {
    localStorage.setItem("theme", "light");
    document.documentElement.setAttribute("data-theme", "light");
  });
  await page.reload();

  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");

  await page
    .getByRole("button", { name: "Toggle colour theme" })
    .click();

  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");

  await page.reload();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
});

test("no horizontal overflow at 375px", async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 });

  for (const path of ["/", "/projects", "/about"]) {
    await page.goto(path);

    const overflow = await page.evaluate(
      () =>
        document.documentElement.scrollWidth -
        document.documentElement.clientWidth,
    );

    expect(overflow).toBeLessThanOrEqual(0);
  }
});

test("the resume is served as a PDF", async ({ request }) => {
  const response = await request.get("/resume.pdf");

  expect(response.status()).toBe(200);
  expect(response.headers()["content-type"]).toContain("application/pdf");
});
