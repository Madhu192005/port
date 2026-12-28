import { test, expect, type Page } from "@playwright/test";
import { featured, number } from "../src/components/gallery";

async function travel(page: Page, step: number) {
  await page.locator("#work").evaluate(
    (work, ratio) => {
      const r = work.getBoundingClientRect();
      scrollTo({
        top: r.top + scrollY + (r.height - innerHeight) * ratio,
        behavior: "instant",
      });
    },
    step / (featured.length - 1),
  );
}
async function active(page: Page, index: number) {
  const project = featured[index];
  await expect(page.locator(".work-title h3[aria-label]")).toHaveAccessibleName(
    project.title,
  );
  await expect(page.locator(".work-count")).toHaveAccessibleName(
    number(index) + " of " + featured.length,
  );
  await expect(
    page.locator(".work-bottom [aria-current=true]"),
  ).toHaveAccessibleName(project.title);
  await expect(page.locator(".work-info li")).toHaveText(project.stack);
  const links = await page
    .locator(".work-actions a")
    .evaluateAll((els) => els.map((a) => a.getAttribute("href")));
  expect(links).toEqual([project.repo, project.demo].filter(Boolean));
}
const sizes = [
  [320, 568],
  [360, 800],
  [390, 844],
  [430, 932],
  [768, 1024],
  [1024, 768],
  [1366, 768],
  [1440, 900],
  [1900, 900],
];
for (const [width, height] of sizes) {
  test("cylinder layout " + width + "x" + height, async ({ page }) => {
    const errors: string[] = [];
    page.on("pageerror", (e) => errors.push(e.message));
    page.on("console", (m) => {
      if (m.type() === "error") errors.push(m.text());
    });
    await page.setViewportSize({ width, height });
    await page.goto("/#work");
    await page.evaluate(() => document.fonts.ready);
    await expect(page.locator(".work-theatre")).toHaveAttribute(
      "data-mode",
      "webgl",
      { timeout: 12000 },
    );
    for (const i of [0, 1, 2, 3, 4, 2, 0]) {
      await travel(page, i);
      await active(page, i);
      await expect(page.locator(".work-stage")).toBeInViewport({ ratio: 0.98 });
      const bounds = await page.evaluate(() => {
        const box = (selector: string) =>
          document.querySelector(selector)!.getBoundingClientRect();
        return [
          document.documentElement.scrollWidth <= innerWidth,
          box(".work-theatre").width <= innerWidth + 1,
          box(".work-actions").right <= innerWidth,
          box(".work-actions").bottom <= box(".work-bottom nav").top + 1,
          box(".work-title h3[aria-label]").bottom <=
            box(".work-info").top + 2 ||
            box(".work-title").right <= box(".work-info").left,
          box(".work-bottom").bottom <= innerHeight + 1,
        ];
      });
      expect(bounds, "project " + i).toEqual(Array(6).fill(true));
    }
    await page.getByRole("link", { name: "Skip gallery" }).click();
    await expect(page.locator("#skills")).toBeInViewport();
    expect(errors).toEqual([]);
  });
}
test("selection, detail focus and scroll restoration, context loss", async ({
  page,
}) => {
  await page.goto("/#work");
  await expect(page.locator(".work-theatre")).toHaveAttribute(
    "data-mode",
    "webgl",
  );
  await page.locator(".work-bottom button").nth(3).click();
  await active(page, 3);
  const button = page.getByRole("button", { name: "View Project" });
  const y = await page.evaluate(() => scrollY);
  await button.click();
  const dialog = page.getByRole("dialog");
  await expect(dialog).toHaveAccessibleName(featured[3].title);
  await expect(dialog.getByRole("img")).toHaveJSProperty("complete", true);
  await expect(
    dialog.getByRole("button", { name: "Close dialog" }),
  ).toBeFocused();
  await page.keyboard.press("Escape");
  await expect(button).toBeFocused();
  expect(await page.evaluate(() => scrollY)).toBe(y);
  await page
    .locator(".work-theatre canvas")
    .evaluate((c) =>
      (c as HTMLCanvasElement)
        .getContext("webgl2")!
        .getExtension("WEBGL_lose_context")!
        .loseContext(),
    );
  await expect(page.locator(".work-theatre")).toHaveAttribute(
    "data-mode",
    "css",
  );
  await page.getByLabel("Next project").click();
  await active(page, 4);
});
test("mobile swipe and reverse", async ({ browser }) => {
  const page = await browser.newPage({
    viewport: { width: 390, height: 844 },
    isMobile: true,
    hasTouch: true,
  });
  await page.goto("/#work");
  await expect(page.locator(".work-theatre")).toHaveAttribute(
    "data-mode",
    "webgl",
  );
  const session = await page.context().newCDPSession(page);
  for (const [a, b, index] of [
    [300, 70, 1],
    [70, 300, 0],
  ]) {
    await session.send("Input.dispatchTouchEvent", {
      type: "touchStart",
      touchPoints: [{ x: a, y: 310 }],
    });
    await session.send("Input.dispatchTouchEvent", {
      type: "touchMove",
      touchPoints: [{ x: b, y: 309 }],
    });
    await session.send("Input.dispatchTouchEvent", {
      type: "touchEnd",
      touchPoints: [],
    });
    await active(page, index);
    await page.waitForTimeout(400);
  }
  await page.close();
});
test("no WebGL, reduced motion, light theme and manual controls", async ({
  page,
}) => {
  await page.addInitScript(() => {
    Object.defineProperty(HTMLCanvasElement.prototype, "getContext", {
      value: () => null,
    });
  });
  await page.goto("/#work");
  await page.getByLabel("Next project").click();
  await active(page, 1);
  await expect(page.locator(".work-theatre")).toHaveAttribute(
    "data-mode",
    "css",
  );
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.locator(".theme").evaluate((el) => (el as HTMLElement).click());
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
  await page.locator(".work-bottom button").nth(4).click();
  await active(page, 4);
  await expect(page.locator(".work-stage")).toHaveCSS("position", "static");
  await expect(page.locator('.work-fallback img[data-slot="0"]')).toHaveCSS(
    "opacity",
    "1",
  );
});
