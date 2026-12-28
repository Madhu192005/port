import { useEffect, useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { External, Label } from "../components/UI";
import { profile } from "../content";
export interface Day {
  date: string;
  count: number;
}
export function parseDays(raw: unknown): Day[] {
  if (
    !raw ||
    typeof raw !== "object" ||
    !("contributions" in raw) ||
    !Array.isArray(raw.contributions)
  )
    throw Error("Invalid contributions");
  return raw.contributions
    .map((d: Day) => {
      if (
        !d ||
        !/^\d{4}-\d{2}-\d{2}$/.test(d.date) ||
        !Number.isInteger(d.count) ||
        d.count < 0
      )
        throw Error("Invalid day");
      return { date: d.date, count: d.count };
    })
    .sort((a, b) => a.date.localeCompare(b.date))
    .slice(-365);
}
export default function Activity() {
  const [state, setState] = useState<"loading" | "error" | "ready">("loading"),
    [days, setDays] = useState<Day[]>([]);
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const controller = new AbortController();
    let alive = true;
    let timeout: ReturnType<typeof setTimeout>;
    const io = new IntersectionObserver(
      (entries) => {
        if (!entries[0].isIntersecting) return;
        io.disconnect();
        timeout = setTimeout(() => controller.abort(), 8500);
        fetch(
          "https://github-contributions-api.jogruber.de/v4/Madhu192005?y=last",
          { signal: controller.signal },
        )
          .then((r) => {
            if (!r.ok) throw Error();
            return r.json();
          })
          .then(parseDays)
          .then((d) => {
            if (alive) {
              setDays(d);
              setState("ready");
            }
          })
          .catch(() => {
            if (alive) setState("error");
          })
          .finally(() => clearTimeout(timeout));
      },
      { rootMargin: "250px" },
    );
    if (ref.current) io.observe(ref.current);
    return () => {
      alive = false;
      io.disconnect();
      clearTimeout(timeout);
      controller.abort();
    };
  }, []);
  const total = days.reduce((n, d) => n + d.count, 0);
  return (
    <section className="section wrap" ref={ref} id="github">
      <Label>Open source</Label>
      <div className="section-heading">
        <h2>
          GitHub activity<span>.</span>
        </h2>
        <External url={profile.github}>
          Madhu192005 <ArrowUpRight size={16} />
        </External>
      </div>
      <div className="activity" role="status">
        {state === "loading" ? (
          "Loading contribution activity…"
        ) : state === "error" ? (
          "Contribution data is unavailable. Explore my activity on GitHub."
        ) : total === 0 ? (
          "No contributions in the returned period."
        ) : (
          <>
            <p>
              {total} contributions · {days[0].date} – {days.at(-1)?.date}
            </p>
            <div className="calendar" aria-hidden="true">
              {days.map((d) => (
                <i
                  key={d.date}
                  title={d.date + " · " + d.count}
                  data-level={Math.min(4, d.count)}
                />
              ))}
            </div>
          </>
        )}
      </div>
    </section>
  );
}
