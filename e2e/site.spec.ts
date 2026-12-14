import { expect, test } from "@playwright/test";

const projects = ["mabeet", "qr-qar", "call99", "kfs-edu"];

test("English home page renders the main sections", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator("html")).toHaveAttribute("lang", "en");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "Ahmed Harraz",
  );
  for (const id of ["about", "projects", "experience", "notes", "contact"]) {
    await expect(page.locator(`#${id}`)).toBeAttached();
  }
  await expect(page.locator("#projects article")).toHaveCount(projects.length);
});

test("Arabic home page is right-to-left", async ({ page }) => {
  await page.goto("/ar");
  await expect(page.locator("html")).toHaveAttribute("dir", "rtl");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("أحمد حرّاز");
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

test("notes are readable and Arabic URLs redirect to them", async ({
  page,
}) => {
  await page.goto("/ar/notes/preventing-double-bookings");
  await expect(page).toHaveURL(/\/notes\/preventing-double-bookings$/);
  await expect(page.getByRole("heading", { level: 1 })).toContainText(
    "double bookings",
  );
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
