import { useRef, useState, type CSSProperties } from "react";
import { skills } from "../content";
import { SkillIcon } from "./SkillIcon";
import { Label } from "./UI";
import {
  AnimatePresence,
  motion,
  useInView,
  useReducedMotion,
} from "framer-motion";
export function SkillShowcase() {
  const [group, setGroup] = useState("Programming");
  const reduced = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const visible = useInView(ref);
  const names = skills[group].split(", ");
  return (
    <section className="section wrap skills-section">
      <Label>Toolkit</Label>
      <h2>
        Skills<span>.</span>
      </h2>
      <div ref={ref} className="skill-layout">
        <div className="skill-nav" aria-label="Skill categories">
          {Object.keys(skills).map((s, i) => (
            <button
              style={
                {
                  "--step": i,
                  "--count": Object.keys(skills).length,
                } as CSSProperties
              }
              aria-pressed={group === s}
              key={s}
              onClick={() => setGroup(s)}
            >
              {group === s && (
                <motion.span
                  className="skill-active-backdrop"
                  layoutId="skill-active"
                  transition={{ duration: reduced ? 0 : 0.28 }}
                />
              )}
              <span className="category-bolt" aria-hidden="true" />
              <span className="skill-nav-text">{s}</span>
            </button>
          ))}
        </div>
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            className={"skill-detail" + (visible ? " in-view" : "")}
            key={group}
            initial={
              reduced
                ? false
                : { opacity: 0, clipPath: "polygon(0 0,0 0,-20% 100%,0 100%)" }
            }
            animate={{
              opacity: 1,
              clipPath: "polygon(0 0,120% 0,100% 100%,0 100%)",
            }}
            exit={
              reduced
                ? { opacity: 1 }
                : {
                    opacity: 0,
                    clipPath: "polygon(120% 0,120% 0,100% 100%,100% 100%)",
                  }
            }
            transition={{ duration: reduced || !visible ? 0 : 0.27 }}
          >
            <h3>{group}</h3>
            <div className="skill-grid">
              {names.map((name, i) => {
                return (
                  <div
                    className="skill-card"
                    key={name}
                    style={{ "--step": i } as CSSProperties}
                    title={name}
                  >
                    <SkillIcon name={name} />
                    <svg
                      aria-hidden="true"
                      className="skill-trace"
                      width="100%"
                      height="100%"
                    >
                      <rect width="100%" height="100%" rx="10" pathLength="1" />
                    </svg>
                    <span>{name}</span>
                  </div>
                );
              })}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
