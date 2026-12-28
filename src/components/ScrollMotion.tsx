import { useEffect } from "react";
import "./interior.css";
import "./journey.css";

export function ScrollMotion() {
  useEffect(() => {
    let disposed = false;
    let cleanup = () => {};
    async function setup() {
      const { gsap } = await import("gsap");
      const { ScrollTrigger } = await import("gsap/ScrollTrigger");
      if (disposed) return;
      gsap.registerPlugin(ScrollTrigger);
      const media = gsap.matchMedia();
      media.add("(prefers-reduced-motion: no-preference)", () => {
        const main = document.querySelector("main")!;
        main.classList.add("scroll-linked");
        const grid = document.querySelector<HTMLElement>(".service-grid")!;
        const path = grid.querySelector<SVGPathElement>(".launch-route")!;
        const rocket = grid.querySelector<HTMLElement>(".scroll-rocket")!;
        const length = path.getTotalLength();
        // Motion is eased in position, never in elapsed time after a scroll.
        function scrub(
          selector: string,
          start: string,
          end: string | (() => string),
          variable = "--phase",
          ease = "power1.inOut",
        ) {
          gsap.utils.toArray<HTMLElement>(selector).forEach((el) => {
            gsap.fromTo(
              el,
              { [variable]: 0 },
              {
                [variable]: 1,
                ease,
                scrollTrigger: {
                  trigger: el,
                  start,
                  end,
                  scrub: true,
                  invalidateOnRefresh: true,
                },
              },
            );
          });
        }
        scrub(
          ".section > .label, .section-heading, #resume h2, .activity",
          "top 99%",
          "top 74%",
        );
        scrub(".featured > div", "top 99%", "top 55%");
        scrub("#about h2, .prose p", "top 99%", "top 72%");
        scrub(".service-grid > div:not(.launch-lane)", "top 99%", "top 60%");
        scrub("#skills", "top 77%", "top 35%", "--icons");
        scrub(
          "#skills",
          "top 76%",
          () =>
            matchMedia("(max-width:640px)").matches ? "top 20%" : "bottom 48%",
          "--charge",
          "none",
        );
        scrub(
          ".timeline",
          "top 74%",
          "bottom 74%",
          "--timeline-progress",
          "none",
        );
        scrub(".timeline article", "top 91%", "top 60%");
        scrub(".disclosure article", "top 99%", "top 75%");
        scrub("#contact", "top 98%", "clamp(top 38%)", "--flight", "none");
        scrub("footer", "top bottom", "clamp(top 75%)", "--footer-progress");
        const flight = { distance: 0 };
        gsap.to(flight, {
          distance: length,
          ease: "none",
          scrollTrigger: {
            trigger: grid,
            start: "top 54%",
            end: "bottom 49%",
            scrub: true,
          },
          onUpdate() {
            const point = path.getPointAtLength(flight.distance);
            rocket.style.left = point.x + "%";
            rocket.style.top = point.y + "%";
            path.style.strokeDashoffset = String(1 - flight.distance / length);
          },
        });
        gsap.fromTo(
          ".scroll-progress",
          { scaleX: 0 },
          {
            scaleX: 1,
            ease: "none",
            scrollTrigger: { start: 0, end: "max", scrub: true },
          },
        );
        gsap.fromTo(
          ".edge-trails",
          { "--journey": 0 },
          {
            "--journey": 1,
            ease: "none",
            scrollTrigger: {
              trigger: "#work",
              start: "top bottom",
              end: "max",
              scrub: true,
            },
          },
        );
        let frame = 0;
        const resize = new ResizeObserver(() => {
          cancelAnimationFrame(frame);
          frame = requestAnimationFrame(() => ScrollTrigger.refresh());
        });
        resize.observe(main);
        main
          .querySelectorAll("details,#skills")
          .forEach((el) => resize.observe(el));
        return () => {
          resize.disconnect();
          cancelAnimationFrame(frame);
          main.classList.remove("scroll-linked");
          rocket.removeAttribute("style");
          path.style.removeProperty("stroke-dashoffset");
        };
      });
      cleanup = () => media.revert();
    }
    void setup();
    return () => {
      disposed = true;
      cleanup();
    };
  }, []);
  return (
    <>
      <div className="scroll-progress" aria-hidden="true" />
      <div className="edge-trails" aria-hidden="true" />
    </>
  );
}
