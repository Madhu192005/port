import { services } from "../content";
import { Journey } from "./Journey";
import { Label } from "../components/UI";
import { ServiceArt } from "../components/ServiceArt";
import { lazy, Suspense, useEffect, useState } from "react";
const SkillShowcase = lazy(() =>
  import("../components/SkillShowcase").then((module) => ({
    default: module.SkillShowcase,
  })),
);
export function DeferredSkills() {
  const [load, setLoad] = useState(
    () =>
      Boolean(location.hash) ||
      matchMedia("(prefers-reduced-motion:reduce)").matches,
  );
  useEffect(() => {
    if (load) return;
    const preference = matchMedia("(prefers-reduced-motion:reduce)");
    function start() {
      setLoad(true);
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) start();
      },
      { rootMargin: "125% 0px" },
    );
    observer.observe(document.getElementById("skills")!);
    preference.addEventListener("change", start);
    window.addEventListener("hashchange", start);
    return () => {
      observer.disconnect();
      preference.removeEventListener("change", start);
      window.removeEventListener("hashchange", start);
    };
  }, [load]);
  return (
    <div id="skills">
      <Suspense
        fallback={
          <div className="section wrap" aria-label="Skills loading">
            Loading skills…
          </div>
        }
      >
        {load && <SkillShowcase />}
      </Suspense>
    </div>
  );
}
export default function Background() {
  return (
    <>
      <section id="services" className="section wrap services-section">
        <Label>What I do</Label>
        <h2>
          Services<span>.</span>
        </h2>
        <div className="service-grid">
          <aside aria-hidden="true" className="launch-lane">
            <div className="launch-window">
              <svg
                width="100%"
                height="100%"
                viewBox="0 0 100 100"
                preserveAspectRatio="none"
                fill="none"
              >
                <path
                  className="launch-route"
                  d="M50 99 C5 80 94 71 55 53 S16 19 54 1"
                  pathLength="1"
                  stroke="#458eff"
                  strokeDasharray="1"
                  strokeDashoffset="1"
                  vectorEffect="non-scaling-stroke"
                />
              </svg>
              <svg
                className="scroll-rocket"
                width="32"
                height="72"
                viewBox="0 0 32 72"
              >
                <defs>
                  <linearGradient id="plume" x2="0" y2="1">
                    <stop stopColor="#0c54ff" />
                    <stop offset="1" stopColor="#80dcff" stopOpacity="0" />
                  </linearGradient>
                </defs>
                <path d="M11 31H21L16 72Z" fill="url(#plume)" />
                <path
                  d="M10 17L2 30V36L13 28H19L30 36V30L22 17Z"
                  fill="#1356ff"
                />
                <path
                  d="M16 1Q4 14 11 30H21Q28 14 16 1Z"
                  fill="white"
                  stroke="#1356ff"
                  strokeWidth="1.6"
                />
                <path d="M11 10L16 1 21 10Z" fill="#1356ff" />
                <circle cx="16" cy="17" r="3.2" fill="#1356ff" />
              </svg>
            </div>
          </aside>
          {services.map(([title, desc], i) => (
            <div key={title}>
              <article className="service-card">
                <ServiceArt index={i} />
                <span className="service-number">0{i + 1}</span>
                <h3>{title}</h3>
                <p>{desc}</p>
              </article>
            </div>
          ))}
        </div>
      </section>

      <Journey />
    </>
  );
}
