import { useEffect, useRef, useState } from "react";
export function ProjectPreview({
  kind,
}: {
  kind: "echo" | "supply" | "zip" | "electricity";
}) {
  const host = useRef<HTMLDivElement>(null);
  const [playing, setPlaying] = useState(false);
  useEffect(() => {
    const node = host.current;
    if (!node) return;
    const io = new IntersectionObserver(([entry]) =>
      setPlaying(entry.isIntersecting),
    );
    io.observe(node);
    return () => io.disconnect();
  }, []);
  const stateClass = playing ? " preview-playing" : "";
  if (kind === "echo")
    return (
      <div
        ref={host}
        className={"echo-preview" + stateClass}
        aria-label="Illustrative voice assistant conversation and audio waveform"
      >
        <div className="echo-preview-head">
          <span>VOICE / ASSISTANT</span>
          <span>ILLUSTRATIVE</span>
        </div>
        <div className="echo-wave" aria-hidden="true">
          {Array.from({ length: 35 }, (_, i) => (
            <i
              key={i}
              style={{
                height: 16 + ((i * 17) % 47) + "%",
                animationDelay: i * 0.07 + "s",
              }}
            />
          ))}
        </div>
        <div className="echo-conversation">
          <span>How can I troubleshoot my laptop?</span>
          <span>Let's check the symptoms together.</span>
        </div>
      </div>
    );
  if (kind === "supply")
    return (
      <div
        ref={host}
        className={"supply-preview" + stateClass}
        aria-label="Illustrative inventory and supplier workflow"
      >
        <div className="supply-head">
          <span>INVENTORY / WORKFLOW</span>
          <span>ILLUSTRATIVE</span>
        </div>
        <div className="supply-track">
          <div className="supply-box">STOCK</div>
          <i />
          <div className="supply-box">AUDIT</div>
          <i />
          <div className="supply-box">SUPPLIER</div>
        </div>
        <div className="supply-shelves" aria-hidden="true">
          {Array.from({ length: 8 }, (_, i) => (
            <span key={i} style={{ animationDelay: i * 0.12 + "s" }} />
          ))}
        </div>
        <small>Illustrative states · no live inventory data</small>
      </div>
    );
  if (kind === "zip")
    return (
      <div
        ref={host}
        className={"terminal-preview" + stateClass}
        aria-label="Illustrative animation of ZIP compression and extraction"
      >
        <div className="terminal-bar">
          <span />
          <span />
          <span />
          <b>archive / terminal</b>
        </div>
        <div className="terminal-lines">
          <p>
            <em>$</em> zip -r project.zip project/
          </p>
          <p className="terminal-step">adding: project/src/</p>
          <p className="terminal-step delay-one">adding: project/assets/</p>
          <p className="terminal-step delay-two">
            <strong>✓</strong> archive ready
          </p>
          <p className="terminal-step delay-three">
            <em>$</em> unzip project.zip
          </p>
          <p className="terminal-step delay-four">
            <strong>✓</strong> files extracted
          </p>
        </div>
        <span className="preview-note">Illustrative workflow</span>
        <div className="archive-flow" aria-hidden="true">
          <span>▣</span>
          <span>▣</span>
          <b>ZIP</b>
          <span>▣</span>
        </div>
      </div>
    );
  return (
    <div
      ref={host}
      className={"forecast-preview" + stateClass}
      aria-label="Illustrative historical and predicted electricity demand trends"
    >
      <div className="forecast-header">
        <span>DEMAND / FORECAST</span>
        <span>ILLUSTRATIVE</span>
      </div>
      <svg
        viewBox="0 0 600 230"
        role="img"
        aria-label="Illustrative line chart with historical and forecast trends"
      >
        <defs>
          <linearGradient id="forecast-fill" x1="0" y1="0" x2="0" y2="1">
            <stop stopColor="#3154e8" stopOpacity=".24" />
            <stop offset="1" stopColor="#3154e8" stopOpacity="0" />
          </linearGradient>
        </defs>
        <g className="chart-grid">
          <path d="M25 35H575M25 85H575M25 135H575M25 185H575" />
        </g>
        <path
          d="M25 169 L65 143 L105 153 L145 110 L185 126 L225 93 L265 107 L305 67 L345 83 L385 57 L425 75 L465 43 L505 57 L545 29 L575 40 L575 205 L25 205Z"
          fill="url(#forecast-fill)"
        />
        <path
          className="history-line"
          d="M25 169 L65 143 L105 153 L145 110 L185 126 L225 93 L265 107 L305 67 L345 83"
        />
        <path
          className="forecast-line"
          d="M345 83 L385 57 L425 75 L465 43 L505 57 L545 29 L575 40"
        />
        <path className="chart-divider" d="M345 25V205" />
      </svg>
      <div className="forecast-legend">
        <span>● Historical</span>
        <span>◌ Predicted</span>
      </div>
      <div className="forecast-points" aria-hidden="true">
        <i />
        <i />
        <i />
        <i />
      </div>
    </div>
  );
}
