import { useEffect, useRef, useState, type ReactNode } from "react";
import {
  MousePointer2,
  FileInput,
  BrainCircuit,
  Check,
  Settings,
  Search,
  Megaphone,
} from "lucide-react";

function step(delay: number, children: ReactNode, effect = "assemble") {
  return (
    <g
      className={"stage-part " + effect}
      style={{ animationDelay: delay + "s" }}
    >
      {children}
    </g>
  );
}
function bars(x: number, y: number, widths: number[]) {
  return widths.map((width, i) => (
    <rect
      key={i}
      x={x}
      y={y + i * 9}
      width={width}
      height="4"
      rx="2"
      className="ice"
    />
  ));
}
function browser() {
  return (
    <>
      {step(
        0,
        <>
          <rect x="34" y="13" width="152" height="96" rx="8" />
          <path d="M34 31H186M44 22h2m5 0h2m5 0h2" />
        </>,
      )}
      {step(0.4, <path d="M120 22h12m8 0h12m8 0h15" />, "nav-build")}
      {step(
        0.8,
        <>
          <rect x="46" y="43" width="54" height="53" rx="5" className="ice" />
          <path d="m49 88 18-22 11 11 8-9 11 16" />
          {bars(110, 48, [61, 49, 57])}
          <rect className="ink" x="110" y="81" width="34" height="11" rx="5" />
        </>,
      )}
      {step(
        1.3,
        <MousePointer2 x="132" y="84" fill="#1254ff" stroke="white" />,
        "pointer",
      )}
    </>
  );
}
function Rocket() {
  return (
    <g strokeLinejoin="round">
      <path className="ink" d="M-10 1L-19 11V22L-8 16M10 1L19 11V22L8 16" />
      <path fill="white" d="M0-28Q17-12 9 16H-9Q-17-12 0-28Z" />
      <path className="ink" d="M-7-17L0-28 7-17Z" />
      <circle cx="0" cy="-4" r="5" className="ice" />
      <path d="M-7 20H7" />
      <path className="exhaust ink" d="M-5 24L0 37 5 24Z" />
    </g>
  );
}
function scene(index: number) {
  switch (index) {
    case 0:
      return (
        <>
          {step(0, browser(), "desktop-frame")}
          {step(
            2.7,
            <>
              <rect x="80" y="4" width="60" height="114" rx="10" />
              <path d="M104 11h12M104 111h12" />
              <rect
                x="87"
                y="19"
                width="46"
                height="35"
                rx="3"
                className="ice"
              />
              {bars(88, 62, [42, 34, 39])}
              <rect
                x="88"
                y="94"
                width="26"
                height="7"
                rx="3"
                className="ink"
              />
            </>,
          )}
        </>
      );
    case 1:
      return (
        <>
          {step(
            0,
            <>
              <rect
                x="29"
                y="19"
                width="136"
                height="85"
                rx="5"
                strokeDasharray="4 4"
              />
              <path d="M40 32h114v40H40zM40 32l114 40M40 72l114-40" />
            </>,
          )}
          {step(
            0.55,
            <>
              <rect
                x="40"
                y="32"
                width="114"
                height="40"
                rx="4"
                className="ice"
              />
              <path className="ink" d="M42 68l36-27 28 20 19-14 27 21Z" />
            </>,
            "design-image",
          )}
          {step(0.7, bars(40, 81, [59, 45]), "design-copy")}
          {step(
            0.85,
            <rect
              className="ink"
              x="111"
              y="81"
              width="42"
              height="12"
              rx="6"
            />,
            "design-control",
          )}
          {["#1034bc", "#187aff", "#97dcff"].map((fill, i) => (
            <g key={fill}>
              {step(
                1.1 + i * 0.35,
                <circle cx="185" cy={37 + i * 24} r="9" style={{ fill }} />,
              )}
            </g>
          ))}
          {step(2.1, <MousePointer2 x="143" y="58" fill="#fff" />, "pointer")}
        </>
      );
    case 2:
      return (
        <>
          {[0, 1].map((layer) => (
            <g key={layer}>
              {[0, 1, 2].map((a) =>
                [0, 1, 2].map((b) => (
                  <path
                    key={a + "-" + b}
                    className="wire"
                    d={`M${22 + layer * 58} ${28 + a * 33}l58 ${(b - a) * 33}`}
                  />
                )),
              )}
              {step(
                0.72 + layer * 0.85,
                <path d={layer ? "M80 28L138 61" : "M22 61L80 28"} />,
                "neural-spark",
              )}
            </g>
          ))}
          {[0, 1, 2].map((i) => (
            <g key={i}>
              {step(
                0.2 + i * 0.85,
                <>
                  {[0, 1, 2].map((j) => (
                    <circle
                      key={j}
                      cx={22 + 58 * i}
                      cy={28 + j * 33}
                      r="7"
                      className={i + j === 2 ? "ink" : ""}
                    />
                  ))}
                </>,
              )}
              {step(
                2.5 + i * 0.2,
                <rect
                  x="158"
                  y={24 + 33 * i}
                  width={[26, 44, 19][i]}
                  height="8"
                  rx="4"
                  className="ink"
                />,
                "grow",
              )}
            </g>
          ))}
        </>
      );
    case 3:
      return (
        <>
          {step(
            0,
            <>
              <path className="ice" d="M32 96H188L207 108H13Z" />
              <rect x="36" y="86" width="148" height="15" rx="4" />
              <path d="M46 94h21m84 0h22" />
              <rect x="24" y="39" width="52" height="41" rx="4" />
              <path d="M24 49h52m-35 8-6 6 6 6m16-12 6 6-6 6m-5-15-6 18" />
              <rect x="149" y="45" width="44" height="15" rx="3" />
              <rect x="149" y="65" width="44" height="15" rx="3" />
              <path d="M156 52h5m-5 20h5" />
            </>,
          )}
          {step(0.6, <path d="M48 94H172" />, "signal")}
          {step(
            0.45,
            <g transform="translate(111 33)">
              <Rocket />
            </g>,
            "launch",
          )}
        </>
      );
    case 4:
      return (
        <>
          <path d="M22 62H198" className="wire" />
          {[0, 1, 2].map((i) => (
            <g key={i}>
              {step(
                0.35 + i * 0.75,
                <path d={"M" + (23 + 58 * i) + " 62h58"} />,
                "workflow-current",
              )}
            </g>
          ))}
          {[FileInput, Settings, BrainCircuit, Check].map((Icon, i) => (
            <g key={i}>
              {step(
                i * 0.75,
                <>
                  <circle
                    cx={23 + 58 * i}
                    cy="62"
                    r="21"
                    className={i === 2 ? "ink" : ""}
                  />
                  <Icon
                    x={11 + i * 58}
                    y="50"
                    stroke={i === 2 ? "white" : "currentColor"}
                  />
                </>,
              )}
            </g>
          ))}
        </>
      );
    case 5:
      return (
        <>
          {step(
            0,
            <rect x="54" y="6" width="113" height="108" rx="7" />,
            "unfold",
          )}
          {step(0.45, <path d="M68 22h48" strokeWidth="6" />)}
          {step(
            0.9,
            <rect
              x="67"
              y="34"
              width="86"
              height="37"
              rx="4"
              className="ice"
            />,
          )}
          {step(
            1.3,
            <path d="m83 46-7 6 7 6m14-12 7 6-7 6m-5-15-4 18m25-13h29m-29 9h18" />,
            "grow",
          )}
          {step(2, bars(67, 80, [74, 65, 48]), "grow")}
          {step(
            3,
            <>
              <circle cx="165" cy="94" r="16" className="ink" />
              <Check x="153" y="82" stroke="white" />
            </>,
          )}
        </>
      );
    case 6:
      return (
        <>
          <rect x="30" y="13" width="159" height="94" rx="7" />
          <path d="M44 38h85" strokeWidth="8" className="type-line" />
          <g className="writing-pen">
            <path fill="white" d="M0 0L3-10 25-32 32-25 10-3Z" />
            <path
              className="ink"
              d="M0 0L3-10 10-3ZM20-27L25-32 32-25 27-20Z"
            />
          </g>
          {[101, 122, 91, 72].map((w, i) => (
            <g key={i}>
              {step(1.3 + i * 0.32, bars(44, 54 + i * 10, [w]), "grow")}
            </g>
          ))}
          {step(
            3,
            <>
              <rect
                x="125"
                y="83"
                width="77"
                height="24"
                rx="12"
                className="ink"
              />
              <text
                x="163"
                y="99"
                textAnchor="middle"
                stroke="none"
                fill="white"
                fontSize="11"
              >
                Published
              </text>
            </>,
          )}
        </>
      );
    default:
      return (
        <>
          {step(0, <Search x="18" y="10" />)}
          {step(0.35, <Megaphone x="52" y="10" />)}
          <path d="M18 107H204" />
          {[24, 42, 32, 58, 73].map((h, i) => (
            <g key={i}>
              {step(
                0.55 + i * 0.19,
                <rect
                  x={28 + i * 32}
                  y={105 - h}
                  width="19"
                  height={h}
                  rx="3"
                  className="ice"
                />,
                "rise",
              )}
            </g>
          ))}
          {step(
            1.7,
            <path d="M21 75l46-26 35 9 65-43m-14 0h14v13" strokeWidth="3" />,
            "grow",
          )}
          {step(
            2.1,
            <g transform="translate(190 29) rotate(35) scale(.54)">
              <Rocket />
            </g>,
            "growth-flight",
          )}
        </>
      );
  }
}
export function ServiceArt({ index }: { index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) =>
      setVisible(entry.isIntersecting),
    );
    observer.observe(ref.current!);
    return () => observer.disconnect();
  }, []);
  return (
    <div
      ref={ref}
      className={"service-art" + (visible ? " service-active" : "")}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 220 124"
        fill="white"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {scene(index)}
      </svg>
    </div>
  );
}
