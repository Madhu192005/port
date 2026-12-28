import { projects } from "../content";
import type { Project } from "../types";

export const featured = projects.filter(
  (p): p is Project & Required<Pick<Project, "showcase" | "screenshot">> =>
    Boolean(p.showcase && p.screenshot),
);
export const number = (index: number) => String(index + 1).padStart(2, "0");
export const clamp = (n: number) => Math.max(0, Math.min(1, n));

// Leave a short dwell on each project, including both ends of the scroll range.
export function position(progress: number, count = featured.length) {
  const raw = clamp(progress) * (count - 1);
  const whole = Math.floor(raw);
  const t = clamp((raw - whole - 0.1) / 0.8);
  return whole + t * t * (3 - 2 * t);
}

export function offset(index: number, turn: number, count = featured.length) {
  const d = index - turn;
  return d - Math.round(d / count) * count;
}
export type Frame = { turn: number; entry: number };
