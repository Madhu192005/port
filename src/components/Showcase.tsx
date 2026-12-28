import {
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type PointerEvent,
} from "react";
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { gsap } from "gsap";
import type { Project } from "../types";
import { External } from "./UI";
import { featured, number, offset, position } from "./gallery";
import "./showcase.css";

const last = featured.length - 1;
const reduced = "(prefers-reduced-motion: reduce)";
type Renderer = ReturnType<typeof import("./cylinder").cylinder>;

export function magnet(e: PointerEvent<HTMLDivElement>) {
  if (e.pointerType !== "mouse" || matchMedia(reduced).matches) return;
  const el = (e.target as HTMLElement).closest<HTMLElement>("button,a");
  if (
    !el ||
    (e.type === "pointerout" &&
      e.relatedTarget instanceof Node &&
      el.contains(e.relatedTarget))
  )
    return;
  const r = el.getBoundingClientRect();
  el.style.translate =
    e.type === "pointerout"
      ? ""
      : (e.clientX - r.left - r.width / 2) * 0.11 +
        "px " +
        (e.clientY - r.top - r.height / 2) * 0.18 +
        "px";
}

export function Showcase({ onView }: { onView: (project: Project) => void }) {
  const root = useRef<HTMLElement>(null),
    canvas = useRef<HTMLCanvasElement>(null);
  const nav = useRef<HTMLElement>(null);
  const frame = useRef({ turn: 0, entry: 1 });
  const renderer = useRef<Renderer>(undefined);
  const select = useRef<(i: number) => void>(() => {});
  const drag = useRef<number | null>(null);
  const touch = useRef<[number, number] | null>(null);
  const [index, setIndex] = useState(0);
  const project = featured[index];
  const actions = useRef<HTMLDivElement>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  useLayoutEffect(() => {
    if (matchMedia(reduced).matches) return;
    const reveal = gsap.fromTo(
      actions.current!,
      { opacity: 0.12 },
      { opacity: 1, duration: 0.32, delay: 0.06 },
    );
    // Keep just the outgoing title during its short exit, even when scrubbing fast.
    const h = heading.current!;
    const ghost = h.cloneNode(true) as HTMLElement;
    ghost.removeAttribute("aria-label");
    ghost.setAttribute("aria-hidden", "true");
    ghost.className = "title-exit";
    return () => {
      reveal.revert();
      if (!h.isConnected || matchMedia(reduced).matches) return;
      h.parentElement!.querySelector(".title-exit")?.remove();
      ghost.style.top = h.offsetTop + "px";
      h.before(ghost);
      ghost.animate(
        [
          { opacity: 1, clipPath: "inset(0)", transform: "translateY(0)" },
          {
            opacity: 0,
            clipPath: "inset(0 0 100%)",
            transform: "translateY(-20px)",
          },
        ],
        { duration: 150, fill: "both" },
      ).onfinish = () => ghost.remove();
    };
  }, [index]);
  const [webgl, setWebgl] = useState(false);

  useEffect(() => {
    const el = canvas.current!,
      media = matchMedia(reduced);
    let generation = 0,
      near = false,
      failed = false;
    function stop() {
      generation++;
      renderer.current?.dispose();
      renderer.current = undefined;
    }
    async function load() {
      stop();
      setWebgl(false);
      const memory = (navigator as Navigator & { deviceMemory?: number })
        .deviceMemory;
      if (
        !near ||
        failed ||
        media.matches ||
        (memory && memory <= 2) ||
        navigator.hardwareConcurrency <= 2
      )
        return;
      const id = generation;
      const images = Array.from(el.parentElement!.querySelectorAll("img"));
      try {
        const [module] = await Promise.all([
          import("./cylinder"),
          Promise.all(images.map((img) => img.decode())),
        ]);
        if (id !== generation) return;
        renderer.current = module.cylinder(el, images, frame.current);
        setWebgl(Boolean(renderer.current));
      } catch {
        if (id === generation) stop();
      }
    }
    function lost(e: Event) {
      e.preventDefault();
      failed = true;
      stop();
      setWebgl(false);
    }
    function restore() {
      failed = false;
      void load();
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          near = true;
          observer.disconnect();
          el.parentElement!.querySelectorAll("img").forEach((img) => {
            img.src = img.dataset.src!;
          });
          void load();
        }
      },
      { rootMargin: "240px" },
    );
    observer.observe(el);
    media.addEventListener("change", load);
    el.addEventListener("webglcontextlost", lost);
    el.addEventListener("webglcontextrestored", restore);
    return () => {
      observer.disconnect();
      media.removeEventListener("change", load);
      el.removeEventListener("webglcontextlost", lost);
      el.removeEventListener("webglcontextrestored", restore);
      stop();
    };
  }, []);

  useLayoutEffect(() => {
    const el = root.current!,
      state = frame.current;
    let active = Math.round(state.turn),
      disposed = false;
    const media = gsap.matchMedia();
    // On a cold visit the browser can resolve the fragment before React mounts.
    if (location.hash === "#work") {
      void document.fonts.ready.then(() => {
        if (!disposed && scrollY === 0 && location.hash === "#work")
          el.scrollIntoView({ behavior: "instant" });
      });
    }
    function paint(turn: number, entry: number) {
      state.turn = turn;
      state.entry = entry;
      const next = Math.round(turn);
      if (active !== next) {
        active = next;
        setIndex(next);
      }
      if (el.style.getPropertyValue("--entry") !== String(entry))
        el.style.setProperty("--entry", String(entry));
      renderer.current?.invalidate();
    }
    select.current = (i) => paint(i, 1);
    void import("gsap/ScrollTrigger").then(({ ScrollTrigger }) => {
      if (disposed) return;
      gsap.registerPlugin(ScrollTrigger);
      media.add(
        {
          motion: "(prefers-reduced-motion:no-preference)",
          room: "(min-height: 560px)",
          all: "all",
        },
        (ctx) => {
          if (!ctx.conditions?.motion || !ctx.conditions.room) {
            paint(active, 1);
            select.current = (i) => paint(i, 1);
            return;
          }
          const progress = { value: 0 };
          ScrollTrigger.create({
            trigger: el,
            start: "top 95%",
            end: "top top",
            onUpdate: (st) => paint(state.turn, st.progress),
            onRefresh: (st) => paint(state.turn, st.progress),
          });
          const spin = gsap.to(progress, {
            value: 1,
            ease: "none",
            onUpdate: () => paint(position(progress.value), state.entry),
            scrollTrigger: {
              trigger: el,
              start: "top top",
              end: "bottom bottom",
              scrub: 0.32,
              invalidateOnRefresh: true,
            },
          });
          const trigger = spin.scrollTrigger!;
          select.current = (i) => {
            window.scrollTo({
              top: trigger.start + ((trigger.end - trigger.start) * i) / last,
              behavior: "instant",
            });
            ScrollTrigger.update();
          };
          ScrollTrigger.refresh();
        },
      );
    });
    return () => {
      disposed = true;
      media.revert();
    };
  }, []);

  useLayoutEffect(() => {
    const strip = nav.current!;
    const update = () => {
      const selected = strip.querySelector<HTMLElement>(
        '[aria-current="true"]',
      )!;
      strip.style.setProperty("--x", selected.offsetLeft + "px");
      strip.style.setProperty("--w", selected.offsetWidth + "px");
      strip.scrollTo({
        left:
          selected.offsetLeft - (strip.clientWidth - selected.offsetWidth) / 2,
        behavior: matchMedia(reduced).matches ? "instant" : "smooth",
      });
    };
    const observer = new ResizeObserver(update);
    observer.observe(strip);
    observer.observe(strip.children[index]);
    update();
    return () => observer.disconnect();
  }, [index]);

  function step(direction: number) {
    select.current((index + direction + featured.length) % featured.length);
  }
  const title = project.title;
  return (
    <section
      id="work"
      ref={root}
      aria-label="Selected work"
      style={{ "--steps": last } as React.CSSProperties}
    >
      <div className="work-stage">
        <div className="work-heading">
          <h2>Selected work</h2>
          <a href="#skills">
            Skip gallery <ArrowDown size={14} />
          </a>
          <div
            className="work-count"
            role="img"
            aria-label={number(index) + " of " + featured.length}
          >
            <span>
              <b style={{ translate: "0 " + -index * 100 + "%" }}>
                {featured.map((p, i) => (
                  <i key={p.title}>{number(i)}</i>
                ))}
              </b>
            </span>
            <em>/</em>
            {number(last)}
          </div>
        </div>
        <div
          className="work-theatre"
          role="group"
          aria-label="Project carousel"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
              e.preventDefault();
              step(e.key === "ArrowRight" ? 1 : -1);
            }
          }}
          onPointerDown={(e) => {
            if (
              e.pointerType !== "mouse" ||
              e.button !== 0 ||
              (e.target as Element).closest("button")
            )
              return;
            drag.current = e.clientX;
            e.currentTarget.setPointerCapture(e.pointerId);
          }}
          onPointerMove={(e) => {
            if (drag.current === null) return;
            const delta = e.clientX - drag.current;
            if (Math.abs(delta) > Math.min(150, innerWidth * 0.14)) {
              step(delta < 0 ? 1 : -1);
              drag.current = e.clientX;
            }
          }}
          onLostPointerCapture={() => {
            drag.current = null;
          }}
          data-mode={webgl ? "webgl" : "css"}
          onTouchStart={(e) => {
            const t = e.touches[0];
            touch.current =
              e.touches.length === 1 ? [t.clientX, t.clientY] : null;
          }}
          onTouchCancel={() => {
            touch.current = null;
          }}
          onTouchEnd={(e) => {
            if (!touch.current) return;
            const t = e.changedTouches[0],
              dx = t.clientX - touch.current[0],
              dy = t.clientY - touch.current[1];
            touch.current = null;
            if (Math.abs(dx) > 35 && Math.abs(dx) > 1.4 * Math.abs(dy))
              step(dx < 0 ? 1 : -1);
          }}
        >
          <div className="work-fallback" aria-hidden="true">
            {featured.map((item, i) => {
              const d = offset(i, index);
              return (
                <img
                  key={item.title}
                  alt=""
                  data-src={item.screenshot}
                  data-slot={d}
                />
              );
            })}
          </div>
          <canvas ref={canvas} aria-hidden="true" />
          <button aria-label="Previous project" onClick={() => step(-1)}>
            <ArrowLeft />
          </button>
          <button aria-label="Next project" onClick={() => step(1)}>
            <ArrowRight />
          </button>
        </div>
        <div className="work-meta" aria-live="polite" aria-atomic="true">
          <div className="work-title">
            <small>
              Project {number(index)}
              {project.showcase.illustration ? " · Illustrative preview" : ""}
            </small>
            <h3
              ref={heading}
              aria-label={title}
              data-length={
                title.length > 30
                  ? "long"
                  : title.length > 18
                    ? "medium"
                    : "short"
              }
            >
              <span key={index} aria-hidden="true">
                {title.split(" ").map((word, j) => (
                  <span className="work-word" key={j}>
                    {Array.from(word, (c, k) => (
                      <i
                        key={k}
                        style={{ animationDelay: (j * 4 + k) * 12 + "ms" }}
                      >
                        {c}
                      </i>
                    ))}{" "}
                  </span>
                ))}
              </span>
            </h3>
          </div>
          <div className="work-info">
            <div key={index}>
              <p>{project.showcase.summary}</p>
              <ul>
                {project.stack.map((s, i) => (
                  <li key={s} style={{ animationDelay: 55 * i + "ms" }}>
                    {s}
                  </li>
                ))}
              </ul>
            </div>
            <div
              ref={actions}
              className="work-actions"
              onPointerMove={magnet}
              onPointerOut={magnet}
            >
              <button onClick={() => onView(project)}>
                View Project <ArrowUpRight />
              </button>
              {project.repo && (
                <External url={project.repo}>
                  GitHub <ArrowUpRight />
                </External>
              )}
              {project.demo && (
                <External url={project.demo}>
                  Live Demo <ArrowUpRight />
                </External>
              )}
            </div>
          </div>
        </div>
        <div className="work-bottom">
          <nav ref={nav} aria-label="Select project">
            {featured.map((item, i) => (
              <button
                key={item.title}
                aria-label={item.title}
                aria-current={i === index}
                onClick={() => select.current(i)}
              >
                {number(i)}. {item.showcase.label}
              </button>
            ))}
          </nav>
          <a href="#collection">
            Project index <ArrowUpRight size={16} />
          </a>
        </div>
      </div>
    </section>
  );
}
