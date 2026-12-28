import { gsap } from "gsap";
import { useEffect } from "react";
import "./interior.css";
import "./journey.css";

export function ScrollMotion() {
  useEffect(() => {
    let disposed = false;
    let cleanup = () => {};
    async function setup() {
      const { ScrollTrigger } = await import("gsap/ScrollTrigger");
      const { SplitText } = await import("gsap/SplitText");
      if (disposed) return;
      gsap.registerPlugin(ScrollTrigger, SplitText);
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

        scrub(".service-grid > div:not(.launch-lane)", "top 99%", "top 60%");
        const split = SplitText.create(".intro-copy p", {
          type: "lines",
          mask: "lines",
          autoSplit: true,
          onSplit(self) {
            return gsap.from(self.lines, {
              yPercent: 105,
              stagger: 0.07,
              duration: 0.6,
              scrollTrigger: {
                trigger: ".intro-copy",
                start: "top 92%",
                toggleActions: "play none none reverse",
              },
            });
          },
        });
        gsap.from("#resume button,#resume a", {
          opacity: 0,
          y: 16,
          stagger: 0.09,
          scrollTrigger: {
            trigger: "#resume",
            start: "top 95%",
            toggleActions: "play none none reverse",
          },
        });
        const curve =
          document.querySelector<SVGPathElement>(".draw#career-curve")!;
        const marker = document.querySelector<SVGEllipseElement>(".beacon")!;
        const total = curve.getTotalLength();
        function trace(progress: number) {
          const point = curve.getPointAtLength(progress * total);
          curve.style.strokeDasharray = String(total);
          curve.style.strokeDashoffset = String((1 - progress) * total);
          marker.setAttribute("cx", String(point.x));
          marker.setAttribute("cy", String(point.y));
        }
        ScrollTrigger.create({
          trigger: ".route",
          start: "top 58%",
          end: "bottom 58%",
          onUpdate: (s) => trace(s.progress),
          onRefresh: (s) => {
            // Undo non-uniform viewBox scaling so the indicator stays round.
            const svg = curve.ownerSVGElement!;
            const radius = innerWidth <= 760 ? 6 : 10;
            marker.setAttribute("rx", String(radius * 200 / svg.clientWidth));
            marker.setAttribute("ry", String(radius * 900 / svg.clientHeight));
            trace(s.progress);
          },
        });
        scrub(".route article", "top 90%", "top 51%");
        scrub(".credentials", "top 65%", "bottom 40%", "--deck", "none");
        scrub(".spotlight", "top 62%", "bottom 38%", "--beam", "none");
        scrub(".spotlight li, .journal article", "top 95%", "top 64%");
        scrub("#contact", "top 98%", "top 38%", "--flight", "none");
        gsap.from(".connections a", {
          opacity: 0,
          y: 65,
          rotationX: -32,
          stagger: 0.08,
          duration: 0.65,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".connections",
            start: "top 94%",
            toggleActions: "play none none reverse",
          },
        });
        const observer = new IntersectionObserver((entries) =>
          entries.forEach((entry) =>
            entry.target.classList.toggle("lit", entry.isIntersecting),
          ),
        );
        document
          .querySelectorAll(".connections,.explore")
          .forEach((el) => observer.observe(el));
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
          curve.removeAttribute("style");
          marker.setAttribute("cx", "100");
          marker.setAttribute("cy", "896");
          split.revert();
          observer.disconnect();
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
