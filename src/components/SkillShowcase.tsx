import {
  useSyncExternalStore,
  useLayoutEffect,
  useRef,
  useState,
  type CSSProperties,
} from "react";
import { gsap } from "gsap";
import { motion } from "framer-motion";
import { skills } from "../content";
import { ThunderHammer } from "./ThunderHammer";
import { SkillIcon } from "./SkillIcon";
import { Modal } from "./UI";
import person from "../../assets/madhu-fall.webp";
import { ArrowDown, Plus } from "lucide-react";

const preference = matchMedia("(prefers-reduced-motion:reduce)");
function subscribe(update: () => void) {
  preference.addEventListener("change", update);
  return () => preference.removeEventListener("change", update);
}
function useReducedMotion() {
  return useSyncExternalStore(subscribe, () => preference.matches);
}
const groups = Object.entries(skills);
const categories = ["All", ...Object.keys(skills)];
const sequence = [
  ...new Set(Object.values(skills).flatMap((row) => row.split(", "))),
];
const colors: Record<string, string> = {
  Java: "#dd482a",
  Python: "#316ea2",
  "Rust (Basics)": "#98412a",
  JavaScript: "#f6d72a",
  TypeScript: "#2866ba",
  HTML5: "#e45323",
  CSS3: "#6846b5",
  React: "#64dafb",
  "Node.js": "#377849",
  Git: "#da4f35",
  PostgreSQL: "#385983",
  MongoDB: "#078354",
  Canva: "#006ce0",
  Figma: "#a05bd7",
};
const palette = [
  "#3557bd",
  "#06735d",
  "#833e89",
  "#b34928",
  "#513d9c",
  "#175b80",
];
const clamp = gsap.utils.clamp(0, 1);
function Directory() {
  const [active, set] = useState("All");
  const reduce = useReducedMotion();
  return (
    <div className="toolbox">
      <select
        aria-label="Skill category"
        value={active}
        onChange={(event) => set(event.target.value)}
      >
        {categories.map((group) => (
          <option key={group} value={group}>
            {group === "All" ? "All categories" : group}
          </option>
        ))}
      </select>
      <div className="tool-filter" aria-label="Skill categories">
        {categories.map((g) => (
          <button key={g} aria-pressed={g === active} onClick={() => set(g)}>
            {g}
          </button>
        ))}
      </div>
      <motion.div
        key={active}
        initial={reduce ? false : { opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.23 }}
      >
        {groups
          .filter(([group]) => active === "All" || active === group)
          .map(([group, row]) => (
            <section key={group}>
              <h3>{group}</h3>
              <ul>
                {row.split(", ").map((name) => (
                  <li key={name}>
                    <SkillIcon name={name} />
                    {name}
                  </li>
                ))}
              </ul>
            </section>
          ))}
      </motion.div>
    </div>
  );
}

export function SkillShowcase() {
  const [open, set] = useState(false);
  const reduce = useReducedMotion();
  const stage = useRef<HTMLDivElement>(null);
  // React may mount the fragment target after the browser's initial navigation.
  useLayoutEffect(() => {
    if (location.hash !== "#skills") return;
    let disposed = false;
    void document.fonts.ready.then(() => {
      if (!disposed && scrollY === 0 && location.hash === "#skills")
        document
          .getElementById("skills")
          ?.scrollIntoView({ behavior: "instant" });
    });
    return () => {
      disposed = true;
    };
  }, []);
  useLayoutEffect(() => {
    const scene = stage.current!;
    if (!scene || reduce) return;
    let stopped = false;
    const mm = gsap.matchMedia();
    void import("gsap/ScrollTrigger").then(({ ScrollTrigger }) => {
      if (stopped) return;
      gsap.registerPlugin(ScrollTrigger);
      mm.add("(prefers-reduced-motion:no-preference)", () => {
        const cards = Array.from(
          scene.querySelectorAll<HTMLElement>(".fall-card"),
        );
        const character = scene.querySelector<HTMLElement>(".fall-person")!;
        const track = scene.parentElement!;
        const deck = scene.querySelector<HTMLElement>(".fall-deck")!;
        let compact = false;
        let cardTravel = 0;
        let portraitCenter = 0;
        let portraitTravel = 0;
        let visible = false;
        let progress = 0;
        const orientation = matchMedia("(orientation: landscape)");
        let landscape = orientation.matches;
        let restoreFrame = 0;
        function syncSparks() {
          character.classList.toggle(
            "charged",
            visible && (compact || (progress > 0 && progress < 1)),
          );
        }
        const observer = new IntersectionObserver(([entry]) => {
          visible = entry.isIntersecting;
          syncSparks();
        });
        observer.observe(scene);
        function render(p: number) {
          progress = p;
          syncSparks();
          const span = compact ? (cardTravel < 110 ? 1.45 : 2.15) : 3.15;
          // Keep the portrait and first/last cards visible at both phone anchors.
          const cursor = compact
            ? p * (cards.length - 1)
            : ((p - 0.105) / 0.77) * (cards.length - 1 + span * 2) - span;
          const enter = clamp(p / 0.23),
            leave = clamp((p - 0.82) / 0.18);
          const y = compact
            ? portraitCenter + (p - 0.5) * portraitTravel + "px"
            : 30 + 36 * p - 75 * (1 - enter) ** 2 + 76 * leave ** 2 + "svh";
          const rotation = compact
            ? Math.sin(p * 7) * 5 - 1
            : -17 + Math.sin(p * 7) * 12 + p * 24;
          const scale = compact
            ? 0.9 + 0.1 * Math.sin(p * Math.PI)
            : 0.73 + 0.27 * Math.sin(p * 3.14);
          character.style.transform =
            "translate(-50%,-50%) translateY(" +
            y +
            ") rotate(" +
            rotation +
            "deg) rotateY(" +
            Math.cos(p * 8) * (compact ? 7 : 14) +
            "deg) scale(" +
            scale +
            ")";
          character.style.opacity = compact
            ? "1"
            : String(clamp(p * 12) * clamp((1 - p) * 12));
          cards.forEach((card, i) => {
            const t = (i - cursor) / span;
            if (Math.abs(t) > 1) {
              if (!card.hidden) card.hidden = true;
              return;
            }
            card.hidden = false;
            const side = i % 2 ? 1 : -1;
            const a = Math.abs(t),
              rim = a ** 4;
            const pop =
              1 + (compact ? 0.04 : 0.12) * Math.exp(-100 * (t - 0.65) ** 2);
            const x =
              side *
              (compact
                ? 36.25 + rim * 4.5 + Math.sin(i * 4 + t) * 0.4
                : 25.8 + rim * 7 + Math.sin(i * 4 + t) * 2);
            const z = -rim * 180;
            const offset = compact ? t * cardTravel + "px" : t * 45 + "svh";
            card.style.transform =
              "translate(-50%,-50%) translate3d(" +
              x +
              "vw," +
              offset +
              "," +
              z +
              "px) rotateX(" +
              -t * 24 +
              "deg) rotateY(" +
              side * (rim * 40 - 8) +
              "deg) rotate(" +
              (Math.sin(i * 3.7) * 9 + t * 6) * (compact ? 0.42 : 1) +
              "deg) scale(" +
              pop * (1 - rim * 0.42) +
              ")";
            card.style.opacity = String(clamp((1 - a) * 4));
          });
        }
        // The reserved track keeps downstream fragment positions stable while this chunk loads.
        ScrollTrigger.create({
          trigger: track,
          pin: scene,
          pinSpacing: false,
          start: "top top",
          end: "bottom bottom",
          anticipatePin: 1,
          refreshPriority: 2,
          onRefresh: (s) => {
            // The gallery above also changes height when the phone rotates.
            // Restore the same point on the new track after GSAP finishes pinning.
            const rotated = landscape !== orientation.matches;
            landscape = orientation.matches;
            const restore =
              rotated &&
              compact &&
              ((progress > 0 && progress < 1) || (visible && progress === 0));
            // Measure the space between controls only when the layout changes.
            compact =
              getComputedStyle(scene)
                .getPropertyValue("--compact-skills")
                .trim() === "1";
            if (compact) {
              if (restore) {
                const target = progress;
                cancelAnimationFrame(restoreFrame);
                // One paint brings the offscreen sections above the track back
                // into layout. Correct any resulting change in the track's top.
                function align() {
                  window.scrollTo({
                    top:
                      scrollY +
                      track.getBoundingClientRect().top +
                      target * (s.end - s.start),
                    behavior: "instant",
                  });
                }
                restoreFrame = requestAnimationFrame(() => {
                  align();
                  restoreFrame = requestAnimationFrame(align);
                });
              }
              const height = deck.clientHeight;
              cardTravel = height * 0.42;
              portraitCenter = deck.offsetTop + height / 2;
              portraitTravel = Math.max(
                0,
                Math.min(height * 0.36, height - character.offsetHeight),
              );
            }
            render(s.progress);
          },
          onUpdate: (s) => {
            if (landscape === orientation.matches) render(s.progress);
          },
        });
        ScrollTrigger.refresh();
        return () => {
          cancelAnimationFrame(restoreFrame);
          observer.disconnect();
        };
      });
    });
    return () => {
      stopped = true;
      mm.revert();
    };
  }, [reduce]);
  if (reduce)
    return (
      <section className="wrap static-tools">
        <h2>All skills</h2>
        <Directory />
      </section>
    );
  return (
    <>
      <div className="fall-stage" ref={stage}>
        <div className="fall-person">
          <ThunderHammer />
          <img
            loading="lazy"
            src={person}
            alt="Madhusudhanan S"
            width="1024"
            height="1536"
          />
        </div>
        <div className="fall-deck" aria-hidden="true">
          {sequence.map((name, i) => (
            <div
              hidden
              key={name}
              style={
                {
                  "--tile": colors[name] ?? palette[i % palette.length],
                } as CSSProperties
              }
              className="fall-card"
            >
              <SkillIcon name={name} />
              <b>{name}</b>
            </div>
          ))}
        </div>
        <div className="fall-top">
          <h2>Technical skills</h2>
          <a href="#collection">
            Skip animation <ArrowDown size={14} />
          </a>
        </div>
        <button className="all-skills" onClick={() => set(true)}>
          All Skills <Plus size={17} />
        </button>
      </div>
      {open && (
        <Modal title="All Skills" onClose={() => set(false)}>
          <Directory />
        </Modal>
      )}
    </>
  );
}
