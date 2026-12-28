import { useEffect } from "react";
import { ArrowRight } from "lucide-react";
import { profile } from "../content";

// Each perimeter starts on the lightning's centre line. The counters
// in A and D stay open when the outline fills.
const glyphs: Record<string, string> = {
  M: "M0 40V0H16L33 31 50 0H66V80H49V34L32 63 17 35V80H0V52L8 37Z",
  A: "M12 40L24 0H41L64 80H47L43 65H21L17 80H0ZM25 50H39L32 21Z",
  D: "M0 40V0H42L60 18V62L42 80H0V51L8 37ZM18 16V64H34L42 56V24L34 16Z",
  H: "M0 40V0H18V32H42V0H60V80H42V48H29L35 39 18 48V80H0Z",
  U: "M0 40V0H18V57L25 64H35L42 57V0H60V64L44 80H16L0 64Z",
  S: "M7 40L1 34V15L16 0H61L52 16H23L18 21V27L59 43V65L44 80H0L9 64H37L42 59V54Z",
  N: "M0 40V0H17L44 46V0H61V80H44L17 34V80H0V51L8 37Z",
};
const name = profile.name.toUpperCase();
const letters = Array.from(name.replaceAll(" ", ""), (letter, i) => ({
  letter,
  x: 70 * i + (i >= name.indexOf(" ") ? 28 : 0),
}));

function LightningTitle() {
  return (
    <svg
      className="intro-title"
      role="img"
      aria-label={name}
      viewBox="-55 -25 1110 130"
    >
      <g transform="translate(5 0) skewX(-8)">
        <path
          className="intro-bolt"
          pathLength="1"
          d="M-90 40H0L21 37 33 42 58 29 52 39 70 40 112 44 140 40
             162 38 181 49 177 40 210 40 238 34 249 38 280 40
             304 43 331 26 324 39 350 40 372 35 397 44 420 40
             472 46 490 40 504 38 519 52 516 43 560 40 583 36
             598 39 630 40 663 29 655 39 700 40 721 44 743 37
             770 40 803 45 820 35 840 40 871 38 906 49 900 40 938 40 1090 39"
        />
        {letters.map(({ letter, x }, i) => (
          <g
            key={i}
            transform={"translate(" + x + " 0)"}
            style={{ animationDelay: 1200 + i * 18 + "ms" }}
          >
            <path
              className="intro-fork"
              pathLength="1"
              d="M0 40l15 -9 -3 7 20 -16M0 40l19 11 -3 -6 23 14"
            />
            <path
              className="intro-letter"
              pathLength="1"
              fillRule="evenodd"
              d={glyphs[letter]}
            />
          </g>
        ))}
      </g>
    </svg>
  );
}
export function CinematicIntro({ onFinish }: { onFinish: () => void }) {
  useEffect(() => {
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const preference = matchMedia("(prefers-reduced-motion: reduce)");
    preference.addEventListener("change", onFinish);
    const timer = window.setTimeout(onFinish, 3500);
    return () => {
      clearTimeout(timer);
      document.body.style.overflow = previous;
      preference.removeEventListener("change", onFinish);
    };
  }, [onFinish]);
  return (
    <div
      className="intro"
      role="dialog"
      aria-modal="true"
      aria-label="MADHU introduction"
    >
      <LightningTitle />
      <button className="intro-skip" autoFocus onClick={onFinish}>
        Skip Intro <ArrowRight size={16} />
      </button>
    </div>
  );
}
