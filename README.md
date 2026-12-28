# MADHU Portfolio

Personal portfolio for Madhusudhanan S. The existing React and TypeScript site uses Vite, Tailwind CSS, GSAP ScrollTrigger, Framer Motion and Lucide icons. It uses a single light palette, a 4.2 second session intro, responsive project and skill showcases, GitHub activity and three public resume downloads.

## Run locally

Use Node.js 24.12 or newer.

```sh
npm ci
npm run dev
```

Vite prints the local URL. Use `npm run build` and `npm run preview` to inspect the production build.

## Edit content

`src/content.ts` holds the profile, twelve projects, service descriptions, all skills, experience and credentials. `src/types.ts` defines project fields. `src/sections/Projects.tsx` controls the four featured previews and detail dialogs. `src/components/SkillShowcase.tsx` renders the category navigation. `src/components/ServiceArt.tsx` renders the eight service illustrations. Styles and motion preferences are in `src/styles.css`.

All four featured previews are illustrative animations. They show no project metrics or live executions. The original static artwork in `public/art/` can still be reused. To regenerate it, install Python and Pillow and run `python scripts/art.py`. Skill logos are local SVG files. Excel, Canva and Oracle come from Simple Icons 11.15.0. Power BI and Matplotlib come from the Iconify Logos collection. These five files are retained by the generator. Run `node scripts/build-icons.mjs` to regenerate them after `npm ci`. Simple Icons glyphs are CC0. Other skills use neutral Lucide icons.

CSS handles the intro, ambient motion and preview loops. GSAP ScrollTrigger is loaded after mount for scroll progress, heading reveals and parallax, with cleanup on unmount. Framer Motion handles skill category layout transitions. The skills module is split into a separate JavaScript chunk. Preview and service animations pause offscreen. Reduced motion disables the intro and decorative animation. Native scrolling remains available.

## Resume privacy

The three source PDFs in the project root contain phone numbers. They are ignored by Git, omitted from the production build and denied by the Vite development server. The downloadable files in `src/assets/resumes/` are public one page editions created from approved profile details. Review replacements for private details, links and metadata before placing sanitized copies there. Missing files display an availability message with no download action. `python scripts/public-resumes.py` regenerates the supplied public editions with ReportLab.

## Checks

```sh
npm run lint
npm run typecheck
npm test
npm run build
npx playwright install chromium
npm run e2e
npm run links
```

The Playwright suite checks 360, 768, 1024 and 1440 pixel layouts, project filters and links, skills, services, intro and skip behavior, resume downloads, GitHub states, contact controls and accessibility with axe. The live GitHub section requests public dated observations from the GitHub Contributions API and falls back to the profile link if the request fails. The link checker makes HTTP requests, and LinkedIn may reject automated checks with HTTP 999.

## Static deployment

For Vercel, select this directory as project root, use the Vite preset, `npm run build`, and `dist` as output. For GitHub Pages, publish the contents of `dist` through a Pages workflow. Vite uses a relative base for repository subdirectories. Add a canonical URL and sitemap after choosing the production domain. No deployment is automated.
