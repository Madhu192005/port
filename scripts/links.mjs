import { projects, profile } from "../src/content.ts";
const urls = new Set([
  profile.github,
  profile.linkedin,
  ...projects.flatMap((p) => [p.repo, p.demo]).filter(Boolean),
  "https://github-contributions-api.jogruber.de/v4/Madhu192005?y=last",
]);
const results = await Promise.all(
  [...urls].map(async (url) => {
    try {
      const r = await fetch(url, {
        headers: { "User-Agent": "Madhu-portfolio-link-check" },
        signal: AbortSignal.timeout(20000),
      });
      if (url.includes("contributions-api") && r.ok) {
        const data = await r.json();
        return [
          r.status,
          url,
          (data.contributions?.length ?? 0) + " daily observations",
        ];
      }
      await r.body?.cancel();
      return [r.status, url];
    } catch (e) {
      return ["UNVERIFIED", url, e.message];
    }
  }),
);
for (const row of results) console.log(row.join("  "));
if (results.some(([s]) => typeof s !== "number" || s >= 400))
  process.exitCode = 1;
