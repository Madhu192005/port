import { useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";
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

const name = profile.name.split(" ")[0].toUpperCase();
function discharge() {
  let seed = 45;
  const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const branches: string[] = [];
  let bolt = "M-100 40";
  for (let x = -95; x < 1040; x += 9) {
    const y = 40 + Math.sin(x / 40) * 7 + (random() - 0.5) * 23;
    bolt += " L" + x + " " + y;
    if (random() < 0.24) {
      let branch = "M" + x + " " + y,
        dx = x,
        dy = y;
      const sign = random() < 0.5 ? -1 : 1;
      for (let j = 0; j < 8; j++) {
        dx += random() * 22 - 6;
        dy += sign * (random() * 19 - 2);
        branch += " L" + dx + " " + dy;
      }
      branches.push(branch);
    }
  }
  return { bolt, branches };
}
const { bolt, branches } = discharge();
export function CinematicIntro({ onFinish,onOpen }: { onFinish: () => void;onOpen:()=>void }) {
  const host = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    const pref = matchMedia("(prefers-reduced-motion:reduce)");
    const skip = (e: KeyboardEvent) => {
      if (e.key === "Escape") onFinish();
    };
    const timer = setTimeout(onFinish, 3050);
    pref.addEventListener("change", onFinish);
    window.addEventListener("keydown", skip);
    const ctx = gsap.context(() => {}, host);
    try {
      ctx.add(() => {
        gsap
          .timeline({ onComplete: onFinish })
          .fromTo(
            ".trace",
            { strokeDashoffset: 1 },
            { strokeDashoffset: 0, duration: 0.88, ease: "power2.in" },
            0,
          )
          .to(
            ".core",
            { strokeDashoffset: 0, duration: 0.52, ease: "power1.inOut" },
            0.38,
          )
          .to(
            ".fork",
            { strokeDashoffset: 0, stagger: 0.014, duration: 0.28 },
            0.43,
          )
          .to(
            ".electric-glyph",
            { strokeDashoffset: 0, stagger: 0.034, duration: 0.42 },
            0.53,
          )
          .to(".flash", { opacity: 0, duration: 0.52 }, 0.93)
          .to(
            ".electric-glyph",
            { fillOpacity: 1, stagger: 0.042, duration: 0.2 },
            0.9,
          )
          .fromTo(
            ".spark",
            { opacity: 1 },
            {
              opacity: 0,
              y: (i) => (i % 2 ? 75 : -75),
              x: 42,
              stagger: 0.017,
              duration: 0.42,
            },
            0.88,
          )
          .to(".sweep", { x: 1200, duration: 0.65 }, 1.55)
          .to(
            ".type-energy",
            {
              scale: 1.035,
              transformOrigin: "50% 50%",
              duration: 0.28,
              yoyo: true,
              repeat: 1,
            },
            1.6,
          )
          .call(onOpen,[],2.32)
          .to(".type-energy", { scaleY: 0, opacity: 0, duration: 0.24 }, 2.2)
          .to(
            ".shutter-top",
            { yPercent: -101, duration: 0.44, ease: "power3.inOut" },
            2.36,
          )
          .to(
            ".shutter-base",
            { yPercent: 101, duration: 0.44, ease: "power3.inOut" },
            2.36,
          )
          .to("button", { opacity: 0, duration: 0.15 }, 2.32);
      });
    } catch {
      onFinish();
    }
    return () => {
      clearTimeout(timer);
      pref.removeEventListener("change", onFinish);
      window.removeEventListener("keydown", skip);
      ctx.revert();
    };
  }, [onFinish,onOpen]);
  return (
    <div ref={host} className="storm" role="dialog" aria-label="Introduction">
      <div className="shutter-top" />
      <div className="shutter-base" />
      <svg role="img" aria-label={name} viewBox="-60 -160 1030 400">
        <defs>
          <linearGradient id="spectrum">
            <stop stopColor="#a6ff00" />
            <stop offset="1" stopColor="#c8ff33" />
          </linearGradient>
          <clipPath id="letter-mask">
            {[...name].map((c, i) => (
              <path
                key={i}
                transform={"translate(" + 70 * i + " 0)"}
                d={glyphs[c]}
                clipRule="evenodd"
              />
            ))}
          </clipPath>
        </defs>
        <g className="flash" stroke="#a6ff00" fill="none">
          <path className="trace" d={bolt} pathLength={1} strokeWidth=".65" />
          {branches.map((d, i) => (
            <path
              className="fork"
              key={i}
              d={d}
              strokeWidth={0.5 + (i % 3) * 0.38}
              pathLength={1}
            />
          ))}
          <path
            className="core"
            d={bolt}
            stroke="#e5ffad"
            strokeWidth="3"
            pathLength={1}
          />
        </g>
        <g className="type-energy" transform="skewX(-7)">
          {[...name].map((c, i) => (
            <path
              className="electric-glyph"
              key={i}
              transform={"translate(" + 70 * i + " 0)"}
              pathLength={1}
              d={glyphs[c]}
              fillRule="evenodd"
              fill="url(#spectrum)"
              fillOpacity={0}
              stroke="#c8ff33"
              strokeWidth="1.6"
            />
          ))}
          <g clipPath="url(#letter-mask)">
            <path
              className="sweep"
              d="M-170 0h118l-45 80h-118z"
              fill="#e5ffad"
            />
          </g>
        </g>
        {Array.from({ length: 36 }, (_, i) => (
          <circle
            key={i}
            className="spark"
            cx={i * 25}
            cy={40 + Math.sin(i) * 28}
            r={(i % 3) + 1}
            opacity={0}
            fill="#e5ffad"
          />
        ))}
      </svg>
      <button autoFocus onClick={onFinish}>
        Skip intro ↗
      </button>
    </div>
  );
}
