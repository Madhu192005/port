import { test, expect, type Page } from "@playwright/test";
import { skills, certs, articles, profile } from "../src/content";
async function jump(page: Page, selector: string, ratio: number) {
  await page.locator(selector).evaluate((el, t) => {
    const r = el.getBoundingClientRect();
    scrollTo({
      top:
        r.top +
        scrollY +
        (el.id === "skills"
          ? t * (r.height - innerHeight)
          : t * r.height - 0.58 * innerHeight),
      behavior: "instant",
    });
  }, ratio);
  await page.evaluate(
    () =>
      new Promise((resolve) =>
        requestAnimationFrame(() => requestAnimationFrame(resolve)),
      ),
  );
}
test("single-line green name even on a light-theme session", async ({
  page,
}) => {
  await page.addInitScript(() => localStorage.setItem("theme", "light"));
  await page.setViewportSize({ width: 320, height: 568 });
  await page.goto("/");
  await expect(page.locator(".storm")).toBeVisible();
  await expect(page.locator(".electric-glyph")).toHaveCount(
    "MADHUSUDHANAN".length,
  );
  await expect(page.locator(".storm svg")).toHaveAccessibleName(
    "MADHUSUDHANAN",
  );
  await expect(page.locator(".shutter-top")).toHaveCSS(
    "background-image",
    /8, 10, 9/,
  );
  await page.keyboard.press("Escape");
  await expect(page.locator(".storm")).toHaveCount(0);
  await expect(page.locator(".hero-portrait")).toHaveJSProperty(
    "naturalWidth",
    1091,
  );
  await expect(page.locator("#about h2")).toHaveText("About me");
  await page.locator(".explore").click();
  await expect(page).toHaveURL(/#work$/);
});
test("keyboard and drag select adjacent projects", async ({ page }) => {
  await page.goto("/#work");
  const region = page.locator(".work-theatre");
  await expect(region).toHaveAttribute("data-mode", "webgl", {
    timeout: 15000,
  });
  await region.focus();
  await page.keyboard.press("ArrowRight");
  await expect(page.locator(".work-count")).toHaveAccessibleName("02 of 5");
  const box = (await region.boundingBox())!;
  const x = box.width / 2,
    y = box.y + box.height / 2;
  await page.mouse.move(x, y);
  await page.mouse.down();
  await page.mouse.move(x + 182, y, { steps: 5 });
  await page.mouse.up();
  await expect(page.locator(".work-count")).toHaveAccessibleName("01 of 5");
});
test("core skills appear without a tunnel, character reverses, dialog restores focus", async ({
  page,
}) => {
  test.setTimeout(100000);
  await page.goto("/#work");
  await expect(page.locator(".pin-spacer .fall-stage")).toHaveCount(1);
  await expect(page.locator("#skills .shaft, #skills .rain")).toHaveCount(0);
  const names = [
    ...new Set(Object.values(skills).flatMap((row) => row.split(", "))),
  ];
  const shown = new Set<string>();
  const body = page.locator(".fall-person");
  await jump(page, "#skills", 0.05);
  const start = (await body.boundingBox())!.y;
  for (let i = 0; i <= 48; i++) {
    await jump(page, "#skills", 0.1 + (0.78 * i) / 48);
    (
      await page
        .locator(".fall-card:not([hidden])")
        .evaluateAll((els) =>
          els
            .filter((e) => Number(getComputedStyle(e).opacity) > 0.5)
            .map((e) => e.textContent!),
        )
    ).forEach((n) => shown.add(n));
  }
  expect([...shown].sort()).toEqual([...names].sort());
  expect((await body.boundingBox())!.y).toBeGreaterThan(start + 200);
  await jump(page, "#skills", 0.05);
  expect(Math.abs((await body.boundingBox())!.y - start)).toBeLessThan(3);
  await jump(page, "#skills", 0.5);
  const hammer = body.locator(".thunder-hammer");
  await expect(hammer).toBeInViewport();
  await expect(hammer.locator(".hammer-arc")).toHaveCSS(
    "animation-play-state",
    "running",
  );
  const button = page.getByRole("button", { name: "All Skills" });
  const pos = await page.evaluate(() => scrollY);
  await button.click();
  const modal = page.getByRole("dialog");
  await expect(modal.locator("h3")).toHaveCount(Object.keys(skills).length);
  await modal.getByRole("button", { name: "Testing", exact: true }).click();
  await expect(modal.locator("li")).toHaveText(skills.Testing.split(", "));
  await page.keyboard.press("Escape");
  await expect(button).toBeFocused();
  expect(await page.evaluate(() => scrollY)).toBe(pos);
  await page.getByRole("link", { name: "Skip animation" }).click();
  await expect(page.locator("#collection")).toBeInViewport();
  await expect(hammer.locator(".hammer-arc")).toHaveCSS(
    "animation-play-state",
    "paused",
  );
});
for (const width of [360, 1366])
  test(
    "winding path, credentials and verified destinations " + width,
    async ({ page }) => {
      await page.setViewportSize({ width, height: 800 });
      await page.goto("/#work");
      await expect(page.locator("main")).toHaveClass(/scroll-linked/);
      for (const ratio of [0.12, 0.5, 0.83, 0.25]) {
        await jump(page, ".route", ratio);
        const [distance, progress] = await page.evaluate(() => {
          const path = document.querySelector<SVGPathElement>("#career-curve")!,
            mark = document.querySelector<SVGEllipseElement>(".beacon")!;
          const length = path.getTotalLength(),
            drawn = length - parseFloat(path.style.strokeDashoffset);
          const p = path.getPointAtLength(drawn);
          return [
            Math.hypot(
              mark.cx.baseVal.value - p.x,
              mark.cy.baseVal.value - p.y,
            ),
            drawn / length,
          ];
        });
        expect(distance).toBeLessThan(0.1);
        expect(progress).toBeCloseTo(ratio, 1);
      }
      for (let i = 0; i < certs.length; i++) {
        const card = page.locator(".credential").nth(i);
        await card.focus();
        await card.press("Enter");
        await expect(page.getByRole("dialog")).toContainText(
          certs[i].split(" — ")[0],
        );
        await page.keyboard.press("Escape");
        await expect(card).toBeFocused();
      }
      await expect(page.locator(".journal a")).toHaveCount(articles.length);
      const links = await page
        .locator(".connections a")
        .evaluateAll((a) => a.map((e) => e.getAttribute("href")));
      expect(links).toEqual([
        profile.github,
        profile.linkedin,
        "mailto:" + profile.email,
        "tel:" + profile.phone,
        profile.medium,
      ]);
    },
  );

test.describe("phone skills", () => {
  test.use({ isMobile: true, hasTouch: true });
  test("phone rotation retains the active skill", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/#skills");
    const stage = page.locator(".pin-spacer .fall-stage");
    await expect(stage).toBeInViewport({ ratio: 0.98 });
    await jump(page, "#skills", 0.4);
    for (const [width, height] of [
      [844, 390],
      [390, 844],
    ]) {
      await page.setViewportSize({ width, height });
      await expect(stage).toHaveCSS("height", height + "px");
      await expect
        .poll(() =>
          page.locator("#skills").evaluate((el) => {
            const box = el.getBoundingClientRect();
            return Math.round((-box.top / (box.height - innerHeight)) * 100);
          }),
        )
        .toBe(40);
      await expect(stage).toBeInViewport({ ratio: 0.98 });
    }
  });
  for (const [width, height] of [
    [320, 568],
    [360, 800],
    [390, 844],
    [430, 932],
    [568, 320],
    [844, 390],
  ]) {
    test(`portrait, hammer and touch controls at ${width}x${height}`, async ({
      page,
    }) => {
      await page.setViewportSize({ width, height });
      await page.goto("/#skills");
      const stage = page.locator(".pin-spacer .fall-stage");
      await expect(stage).toBeInViewport({ ratio: 0.98 });
      await expect(stage.locator(".fall-person img")).toHaveJSProperty(
        "naturalWidth",
        1024,
      );
      for (const progress of [0, 0.23, 0.48, 0.67, 0.94, 1, 0.5]) {
        await jump(page, "#skills", progress);
        const collisions = await stage.evaluate((el) => {
          const rect = (query: string) =>
            el.querySelector(query)!.getBoundingClientRect();
          const hammer = rect(
            '.thunder-hammer path[fill="url(#hammer-steel)"]',
          );
          const person = rect(".fall-person img");
          const deck = rect(".fall-deck");
          const bad: string[] = [];
          if (
            deck.top < rect(".fall-top").bottom ||
            deck.bottom > rect(".all-skills").top
          )
            bad.push("controls");
          if (person.top < deck.top - 1 || person.bottom > deck.bottom + 1)
            bad.push("portrait");
          if (document.documentElement.scrollWidth > innerWidth)
            bad.push("page width");
          for (const card of el.querySelectorAll(".fall-card:not([hidden])")) {
            if (Number(getComputedStyle(card).opacity) < 0.6) continue;
            const box = card.getBoundingClientRect();
            if (
              box.left < 0 ||
              box.right > innerWidth ||
              (box.left < hammer.right &&
                box.right > hammer.left &&
                box.top < hammer.bottom &&
                box.bottom > hammer.top)
            )
              bad.push(card.textContent!);
          }
          return bad;
        });
        expect(collisions, "progress " + progress).toEqual([]);
      }
      await stage.locator(".all-skills").tap();
      const dialog = page.getByRole("dialog");
      await dialog.getByRole("combobox").selectOption("Databases");
      await expect(dialog.locator("li")).toHaveText(
        skills.Databases.split(", "),
      );
      await dialog.getByLabel("Close dialog").tap();
      await expect(dialog).toHaveCount(0);
      await stage.getByRole("link", { name: "Skip animation" }).tap();
      await expect(page.locator("#collection")).toBeInViewport();
    });
  }
});
