import { describe, it, expect } from "vitest";
import { parseDays } from "../src/sections/Activity";
import { selected } from "../src/sections/Projects";
import { filters } from "../src/types";
import { projects } from "../src/content";
describe("project index", () => {
  it("has twelve projects and the requested featured order", () => {
    expect(selected("All")).toHaveLength(12);
    expect(new Set(projects.map((p) => p.title)).size).toBe(12);
    expect(projects.slice(0, 4).map((p) => p.title)).toEqual([
      "Echo Base AI",
      "Supply Chain and Inventory Management",
      "ZIP Compression and Decompression CLI",
      "Electricity Demand Prediction",
    ]);
    expect(projects.map((p) => p.title)).not.toContain("Sweety");
    expect(projects.map((p) => p.title)).not.toContain("WasteWise AI");
  });
  it.each(filters.slice(1))("matches %s", (f) => {
    expect(selected(f).length).toBeGreaterThan(0);
    expect(selected(f).every((p) => p.filters.includes(f))).toBe(true);
  });
});
describe("contributions", () => {
  it("sorts actual observations", () => {
    expect(
      parseDays({
        contributions: [
          { date: "2025-02-02", count: 1 },
          { date: "2025-02-01", count: 2 },
        ],
      }).map((d) => d.count),
    ).toEqual([2, 1]);
  });
  it("allows an empty year", () =>
    expect(parseDays({ contributions: [] })).toEqual([]));
  it.each([
    null,
    {},
    { contributions: [{ date: "bad", count: 0 }] },
    { contributions: [{ date: "2025-02-01", count: -1 }] },
  ])("rejects invalid source data", (data) =>
    expect(() => parseDays(data)).toThrow(),
  );
});

import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { ResumeList } from "../src/components/ResumeList";
it("hides missing resume downloads", () => {
  const html = renderToStaticMarkup(createElement(ResumeList, { files: {} }));
  expect(html).not.toContain("href=");
  expect(html.match(/unavailable/g)).toHaveLength(3);
});
