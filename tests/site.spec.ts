import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
test("intro skip, session memory, automatic completion", async ({
  page,
  context,
}) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Skip intro" }).click();
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  await page.reload();
  await expect(page.getByRole("button", { name: "Skip intro" })).toHaveCount(0);
  const fresh = await context.newPage();
  await fresh.goto("/");
  await expect(fresh.getByRole("button", { name: "Skip intro" })).toBeVisible();
  await expect(fresh.getByRole("button", { name: "Skip intro" })).toHaveCount(
    0,
    { timeout: 6000 },
  );
});
for (const width of [360, 768, 1024, 1440])
  test("responsive layout and accessibility " + width, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/");
    await expect(page.getByRole("button", { name: "Skip intro" })).toHaveCount(
      0,
    );
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
    ).toBe(true);
    if (width <= 800) {
      await page.getByLabel("Toggle navigation").click();
      await page.keyboard.press("Escape");
      await expect(page.getByLabel("Toggle navigation")).toBeFocused();
      await page.getByLabel("Toggle navigation").click();
      await page
        .getByRole("navigation", { name: "Mobile navigation" })
        .getByText("About")
        .click();
    } else
      await page
        .getByRole("navigation", { name: "Primary" })
        .getByText("About")
        .click();
    await expect(page).toHaveURL(/#about$/);
    const result = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
      .analyze();
    expect(
      result.violations.map((v) => [v.id, v.nodes.map((n) => n.target)]),
    ).toEqual([]);
  });
test("filters, dialogs, focus and skills", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/#collection");
  await page
    .getByRole("button", { name: "UI/UX", exact: true })
    .first()
    .click();
  await expect(page.locator(".index-list button")).toHaveCount(1);
  const card = page.getByRole("button", { name: /Food Delivery UI/ });
  await card.click();
  await expect(page.getByRole("dialog")).toContainText("Wireframes");
  await page.keyboard.press("Escape");
  await expect(card).toBeFocused();
  await page.getByRole("button", { name: "All", exact: true }).click();
  await expect(page.locator(".index-list button")).toHaveCount(12);
  await page.locator(".index-list button").first().click();
  await expect(page.getByRole("dialog").getByText("Live demo")).toHaveAttribute(
    "href",
    /voice-core/,
  );
  await page.getByLabel("Close dialog").click();
  await page
    .locator("#skills")
    .getByRole("button", { name: "Analytics", exact: true })
    .click();
  await expect(page.locator(".skill-detail")).toContainText("KPI Analysis");
});
test("light theme, contact, downloads and reduced motion", async ({
  page,
  context,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce", colorScheme: "light" });
  await page.goto("/");
  await page.getByRole("button", { name: "Use light mode" }).click();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
  await expect(page.locator(".knot, .webgl")).toHaveCount(0);
  await expect(page.locator(".stage .hero-portrait")).toBeVisible();
  await expect(page.locator(".wave textPath")).toHaveAttribute(
    "startOffset",
    "0",
  );
  await page.getByRole("button", { name: "View Resume" }).click();
  const modal = page.getByRole("dialog");
  for (const a of await modal.getByRole("link").all()) {
    const href = await a.getAttribute("href");
    const res = await page.request.get(href!);
    expect(res.ok()).toBe(true);
    expect((await res.body()).subarray(0, 4).toString()).toBe("%PDF");
  }
  await expect(modal.getByRole("link")).toHaveCount(3);
  await page.keyboard.press("Escape");
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await page.getByLabel("Copy email").click();
  await expect(page.getByText("Email copied")).toBeVisible();
  expect(await page.evaluate(() => navigator.clipboard.readText())).toBe(
    "madhusudhanan4321@gmail.com",
  );
  await expect(page.locator('a[href^="mailto:"]')).toHaveAttribute(
    "href",
    "mailto:madhusudhanan4321@gmail.com",
  );
  expect(
    (
      await new AxeBuilder({ page })
        .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
        .analyze()
    ).violations.map((v) => v.id),
  ).toEqual([]);
});
for (const mode of ["empty", "error", "success"])
  test("GitHub " + mode, async ({ page }) => {
    let release!: () => void;
    const gate = new Promise<void>((r) => {
      release = r;
    });
    await page.route("**/github-contributions-api.*/**", async (route) => {
      await gate;
      await route.fulfill({
        status: mode === "error" ? 503 : 200,
        json: {
          contributions:
            mode === "success" ? [{ date: "2025-05-23", count: 2 }] : [],
        },
      });
    });
    await page.goto("/#github");
    await expect(page.locator(".activity")).toContainText("Loading");
    await page.locator("#github").scrollIntoViewIfNeeded();
    release();
    await expect(page.locator(".activity")).toContainText(
      mode === "success"
        ? "2 contributions"
        : mode === "error"
          ? "unavailable"
          : "No contributions",
    );
    await expect(page.locator("#github a")).toHaveAttribute(
      "href",
      "https://github.com/Madhu192005",
    );
  });
test("featured previews, services, logos and project links", async ({
  page,
}) => {
  await page.goto("/#work");
  const choices = page.locator(".work-bottom button");
  await expect(choices).toHaveCount(5);
  expect(
    await choices.evaluateAll((nodes) =>
      nodes.map((n) => n.getAttribute("aria-label")),
    ),
  ).toEqual([
    "Echo Base AI",
    "Supply Chain and Inventory Management",
    "ZIP Compression and Decompression CLI",
    "Electricity Demand Prediction",
    "SEO Growth and Website Optimization",
  ]);
  await expect(page.getByText("Sweety")).toHaveCount(0);
  await expect(page.getByText("WasteWise AI")).toHaveCount(0);
  await choices.nth(2).click();
  await expect(page.locator(".work-title h3[aria-label]")).toHaveAccessibleName(
    /ZIP Compression/,
  );
  await page.getByRole("button", { name: "View Project" }).click();
  await page
    .getByText("Illustrative workflow", { exact: true })
    .first()
    .click();
  await expect(page.locator(".terminal-preview")).toBeVisible();
  await expect(page.getByRole("dialog")).toContainText("Safe error handling");
  await expect(page.getByRole("dialog").getByText("GitHub")).toHaveAttribute(
    "href",
    /Zip-Compression-Decompression/,
  );
  await page.keyboard.press("Escape");
  await choices.nth(3).click();
  await expect(page.locator(".work-title h3[aria-label]")).toHaveAccessibleName(
    /Electricity/,
  );
  await page.getByRole("button", { name: "View Project" }).click();
  await page.locator(".workflow summary").click();
  await expect(page.locator(".forecast-preview")).toBeVisible();
  await expect(page.getByRole("dialog")).toContainText("Demand forecasting");
  await expect(page.getByRole("dialog").getByText("GitHub")).toHaveAttribute(
    "href",
    /Electricity-Demand-Prediction/,
  );
  await page.keyboard.press("Escape");
  await expect(page.locator(".service-card")).toHaveCount(8);
  await page
    .locator("#experience")
    .getByText("Certifications", { exact: true })
    .click();
  await expect(page.locator(".credential-card")).toHaveCount(4);
  await page
    .locator("#experience")
    .getByText("Achievements", { exact: true })
    .click();
  await expect(page.locator("details[open] .writing-card")).toHaveCount(5);
  await page
    .locator("#experience")
    .getByText("Technical writing", { exact: true })
    .click();
  await expect(page.locator("details[open] .writing-card")).toHaveCount(8);
  await page
    .locator(".skill-nav")
    .getByRole("button", { name: "Programming" })
    .click();
  const logo = page.locator(".skill-card img").first();
  await expect(logo).toBeVisible();
  expect(
    await logo.evaluate((img: HTMLImageElement) => img.naturalWidth),
  ).toBeGreaterThan(0);
  await page
    .locator(".skill-nav")
    .getByRole("button", { name: "Analytics" })
    .click();
  await expect(page.locator(".skill-detail")).toContainText("KPI Analysis");
});
test("reduced motion skips cinematic introduction", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await expect(page.getByRole("button", { name: "Skip intro" })).toHaveCount(0);
});
test("cinematic transition, scroll motion and preview visibility", async ({
  page,
}) => {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  page.on("console", (message) => {
    if (message.type() === "error") errors.push(message.text());
  });
  await page.goto("/");
  await expect(page.locator(".loader strong")).toHaveText("MADHUSUDHANAN");
  await expect(page.locator(".loader")).toHaveCount(0, { timeout: 6000 });
  await expect(page.getByRole("heading", { level: 1 })).toHaveAccessibleName(
    "Madhusudhanan S",
  );
  await expect(page.locator(".hero-portrait")).toHaveJSProperty(
    "naturalWidth",
    548,
  );
  const ribbon = page.locator(".wave textPath");
  await expect(ribbon).toHaveAttribute("startOffset", /^-/);
  const offset = await ribbon.getAttribute("startOffset");
  await expect.poll(() => ribbon.getAttribute("startOffset")).not.toBe(offset);
  await page
    .locator("#work")
    .evaluate((el) => el.scrollIntoView({ behavior: "instant" }));
  await expect(page.locator(".scroll-progress")).toHaveCSS(
    "transform",
    /matrix/,
  );
  await expect(page.locator(".work-theatre canvas")).toBeInViewport();
  await expect(page.locator(".work-fallback img").first()).toHaveJSProperty(
    "complete",
    true,
  );
  await page.locator("#services").scrollIntoViewIfNeeded();
  await expect(page.locator(".service-active").first()).toBeVisible();
  await page.locator("#skills").scrollIntoViewIfNeeded();
  await page
    .locator(".skill-nav")
    .getByRole("button", { name: "Databases" })
    .click();
  await expect(page.locator(".skill-detail")).toContainText("PostgreSQL");
  expect(errors).toEqual([]);
});

test("all service scenes and skill categories", async ({ page }) => {
  await page.goto("/#services");
  await expect(page.locator(".service-art > svg")).toHaveCount(8);
  for (const art of await page.locator(".service-art").all()) {
    await art.scrollIntoViewIfNeeded();
    await expect(art).toHaveClass(/service-active/);
    expect(
      await art.evaluate((el) => el.getAnimations({ subtree: true }).length),
    ).toBeGreaterThan(0);
  }
  await expect(page.locator(".skill-nav")).toBeVisible();
  for (const button of await page.locator(".skill-nav button").all()) {
    await button.click();
    await expect(page.locator(".skill-detail h3")).toHaveText(
      await button.innerText(),
    );
    for (const card of await page.locator(".skill-card").all()) {
      await card.scrollIntoViewIfNeeded();
      await expect(card.locator(".glyph > :first-child")).toBeVisible();
      await expect
        .poll(() =>
          card.evaluate((el) =>
            Array.from(el.querySelectorAll("img")).every(
              (img) => img.naturalWidth > 0,
            ),
          ),
        )
        .toBe(true);
    }
  }
});

for (const width of [390, 1280])
  test("interior motion and offscreen pause " + width, async ({ page }) => {
    await page.setViewportSize({ width, height: 850 });
    const errors: string[] = [];
    page.on("pageerror", (e) => errors.push(e.message));
    page.on("console", (m) => {
      if (m.type() === "error") errors.push(m.text());
    });
    await page.route("**/github-contributions-api.*/**", (r) =>
      r.fulfill({ json: { contributions: [] } }),
    );
    await page.goto("/#work");
    async function center(selector: string) {
      const target = page.locator(selector).first();
      await target.evaluate((el) =>
        el.scrollIntoView({ behavior: "instant", block: "center" }),
      );
      return target;
    }
    await expect(page.locator("main")).toHaveClass(/scroll-linked/);
    await page.evaluate(async () => {
      await document.fonts.ready;
      document.querySelectorAll("details").forEach((el) => (el.open = true));
    });
    await expect(page.locator(".skill-nav")).toBeVisible();
    // Wait two paints for ResizeObserver and the layout refresh after expansion.
    async function settle() {
      await page.evaluate(
        () =>
          new Promise<void>((resolve) =>
            requestAnimationFrame(() =>
              requestAnimationFrame(() =>
                requestAnimationFrame(() => resolve()),
              ),
            ),
          ),
      );
    }
    await settle();
    for (const [selector, prop, ratio] of [
      ["#work", "--entry", 0.77],
      ["#about h2", "--phase", 0.85],
      [".service-grid>div", "--phase", 0.8],
      ["#skills", "--icons", 0.56],
      [".timeline", "--timeline-progress", 0.58],
      [".credential-card", "--phase", 0.87],
      [".writing-card:has(.award-spark)", "--phase", 0.87],
      [".writing-card:has(.article-paper)", "--phase", 0.87],
      ["#contact", "--flight", 0.77],
    ] as const) {
      const target = page.locator(selector).first();
      const y = await target.evaluate(
        (el, r) =>
          Math.round(
            el.getBoundingClientRect().top + scrollY - innerHeight * r,
          ),
        ratio,
      );
      const sample = async (position: number) => {
        await page.evaluate(
          (top) => scrollTo({ top, behavior: "instant" }),
          position,
        );
        await settle();
        return target.evaluate(
          (el, key) => Number(getComputedStyle(el).getPropertyValue(key)),
          prop,
        );
      };
      const mid = await sample(y);
      expect(
        await page.evaluate(() => document.documentElement.scrollWidth),
        selector,
      ).toBe(width);
      expect(mid, selector).toBeGreaterThan(0);
      expect(mid, selector).toBeLessThan(1);
      await page.waitForTimeout(150);
      expect(
        await target.evaluate(
          (el, key) => Number(getComputedStyle(el).getPropertyValue(key)),
          prop,
        ),
        selector,
      ).toBeCloseTo(mid, 4);
      expect(await sample(y + 66), selector).toBeGreaterThan(mid);
      expect(await sample(y), selector).toBeCloseTo(mid, 4);
    }
    await center(".service-grid");
    await settle();
    const rocket = page.locator(".scroll-rocket");
    const position = () =>
      rocket.evaluate((el) => parseFloat((el as SVGElement).style.top));
    const start = await position();
    await page.evaluate(() => scrollBy({ top: 120, behavior: "instant" }));
    await settle();
    expect(await position()).toBeLessThan(start);
    await page.evaluate(() => scrollBy({ top: -120, behavior: "instant" }));
    await settle();
    expect(await position()).toBeCloseTo(start, 2);
    const pen = await center(".writing-pen");
    await expect(pen).toHaveCSS("animation-play-state", "running");
    await center(".timeline");
    await expect(pen).toHaveCSS("animation-play-state", "paused");

    const email = await center(".contact-line a");
    await email.focus();
    await expect(email).toBeFocused();
    await expect(page.locator(".plane")).toHaveCSS("offset-distance", "100%");
    await page.emulateMedia({ reducedMotion: "reduce" });
    await expect(page.locator(".mail-flight")).toBeHidden();
    await expect(page.locator(".work-theatre")).toHaveAttribute(
      "data-mode",
      "css",
    );
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth),
    ).toBe(width);
    expect(errors).toEqual([]);
  });
