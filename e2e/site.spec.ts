import { expect, test } from "@playwright/test";

const projects = ["mabeet", "qr-qar", "call99", "kfs-edu"];

test("English home page renders the main sections", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator("html")).toHaveAttribute("lang", "en");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "Ahmed Haitham Harraz",
  );
  for (const id of ["about", "projects", "experience", "notes", "contact"]) {
    await expect(page.locator(`#${id}`)).toBeAttached();
  }
  await expect(page.locator("#projects article")).toHaveCount(projects.length);
});

test("Arabic home page is right-to-left", async ({ page }) => {
  await page.goto("/ar");
  await expect(page.locator("html")).toHaveAttribute("dir", "rtl");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("أحمد هيثم حراز");
});

test("language switch keeps the current page", async ({ page, isMobile }) => {
  await page.goto("/projects/call99");
  if (isMobile)
    await page.getByRole("button", { name: "Open navigation" }).click();
  await page.getByRole("link", { name: "اقرأ الموقع بالعربية" }).click();
  await expect(page).toHaveURL(/\/ar\/projects\/call99$/);
  await expect(page.locator("html")).toHaveAttribute("lang", "ar");
});

for (const slug of projects) {
  test(`project page ${slug} loads in both languages`, async ({ page }) => {
    for (const path of [`/projects/${slug}`, `/ar/projects/${slug}`]) {
      const response = await page.goto(path);
      expect(response?.status()).toBe(200);
      await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
    }
  });
}

test("screenshots open in a lightbox", async ({ page }) => {
  await page.goto("/projects/call99");
  await page
    .getByRole("button", { name: /^Enlarge/ })
    .first()
    .click();
  const dialog = page.getByRole("dialog");
  await expect(dialog).toBeVisible();
  await dialog.getByRole("button", { name: "Close" }).click();
  await expect(dialog).toBeHidden();
});

for (const slug of [
  "preventing-double-bookings",
  "verifying-payment-callbacks",
]) {
  test(`note keeps its language and code direction: ${slug}`, async ({
    page,
    isMobile,
  }) => {
    await page.goto("/ar/notes/" + slug);
    await expect(page.locator("html")).toHaveAttribute("lang", "ar");
    await expect(page.locator("h1")).toHaveText(/[ء-ي]/);
    await expect(page.locator("pre").first()).toHaveAttribute("dir", "ltr");
    if (isMobile)
      await page.locator("button[aria-controls=navigation]").click();
    await page.locator("a[hreflang=en]:visible").click();
    await expect(page).toHaveURL(new RegExp("/notes/" + slug + "$"));
    await expect(page.locator("html")).toHaveAttribute("lang", "en");
    if (isMobile)
      await page.locator("button[aria-controls=navigation]").click();
    await page.locator("a[hreflang=ar]:visible").click();
    await expect(page).toHaveURL(new RegExp("/ar/notes/" + slug + "$"));
    await expect(page.locator("html")).toHaveAttribute("lang", "ar");
  });
}

test("switching language keeps the visible home section", async ({
  page,
  isMobile,
}) => {
  await page.goto("/#projects");
  if (isMobile) await page.locator("button[aria-controls=navigation]").click();
  const link = page.locator("a[hreflang=ar]:visible");
  await expect(link).toHaveAttribute("href", "/ar#projects");
  await link.click();
  await expect(page).toHaveURL(/\/ar#projects$/);
  await expect(page.locator("#projects-heading")).toBeInViewport();
});

test("English pages resolve directly and prefixed URLs redirect once", async ({
  request,
}) => {
  for (const path of [
    "/",
    "/projects/mabeet",
    "/notes/preventing-double-bookings",
  ]) {
    const direct = await request.get(path, { maxRedirects: 0 });
    expect(direct.status()).toBe(200);
    const prefixed = await request.get(path === "/" ? "/en" : "/en" + path, {
      maxRedirects: 0,
    });
    expect(prefixed.status()).toBe(308);
    expect(prefixed.headers().location).toBe(path);
  }
});

test("Arabic sticker identifiers stay on one line", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 720 });
  await page.goto("/ar/projects/qr-qar");
  const code = page.getByText("QR-1042", { exact: true });
  await expect(code).toHaveCSS("white-space", "nowrap");
  expect(
    await page.evaluate(() => document.documentElement.scrollWidth),
  ).toBeLessThanOrEqual(320);
});

test("CV, sitemap and robots are served", async ({ request }) => {
  const cv = await request.get("/Ahmed-Harraz-CV.pdf");
  expect(cv.headers()["content-type"]).toContain("application/pdf");
  const sitemap = await request.get("/sitemap.xml");
  expect(await sitemap.text()).toContain("/ar/projects/mabeet");
  expect((await request.get("/robots.txt")).ok()).toBe(true);
});

test("unknown pages return 404", async ({ request }) => {
  expect((await request.get("/does-not-exist")).status()).toBe(404);
});

test("contact form validates before sending", async ({ page }) => {
  await page.goto("/#contact");
  await page.getByRole("button", { name: "Send message" }).click();
  const name = page.getByLabel("Name");
  expect(await name.evaluate((el: HTMLInputElement) => el.validity.valid)).toBe(
    false,
  );
});
