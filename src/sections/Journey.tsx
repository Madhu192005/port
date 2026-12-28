import { useState, type PointerEvent, type CSSProperties } from "react";
import { ArrowUpRight, Award, Medal } from "lucide-react";
import {
  education,
  experience,
  certs,
  achievements,
  articles,
  profile,
} from "../content";
import { Modal, External } from "../components/UI";

const events = [education, ...[...experience].reverse()];
const categories = ["Deployment", "Compression", "Systems programming"];
const posts = [
  profile.medium,
  profile.medium +
    "/deflate-usage-in-zip-compression-decompression-a05dd810e5b8",
  profile.hashnode,
];
export function tilt(e: PointerEvent<HTMLElement>) {
  if (
    e.pointerType !== "mouse" ||
    matchMedia("(prefers-reduced-motion:reduce)").matches
  )
    return;
  const item = e.currentTarget,
    r = item.getBoundingClientRect();
  item.style.setProperty(
    "--rx",
    (e.type === "pointerleave"
      ? 0
      : (0.5 - (e.clientY - r.top) / r.height) * 22) + "deg",
  );
  item.style.setProperty(
    "--ry",
    (e.type === "pointerleave"
      ? 0
      : ((e.clientX - r.left) / r.width - 0.5) * 26) + "deg",
  );
}
function Certificates() {
  const [detail, set] = useState("");

  return (
    <section className="credentials feature">
      <h2>Certifications</h2>
      <div className="fan">
        {certs.map((cert, i) => {
          const [title, issuer] = cert.split(" — ");
          return (
            <button
              key={cert}
              style={{ "--slot": i } as CSSProperties}
              className="credential"
              onClick={() => set(cert)}
              onPointerMove={tilt}
              onPointerLeave={tilt}
            >
              <span>
                <Award />
                {issuer}
              </span>
              <strong>{title}</strong>
              <small>
                Credential details <ArrowUpRight />
              </small>
            </button>
          );
        })}
      </div>
      {detail && (
        <Modal title={detail.split(" — ")[0]} onClose={() => set("")}>
          <p>Issued by {detail.split(" — ")[1]}</p>
        </Modal>
      )}
    </section>
  );
}

export function Journey() {
  return (
    <>
      <section id="experience" className="story feature">
        <h2>The story so far.</h2>
        <div className="route">
          <svg
            aria-hidden="true"
            viewBox="0 0 200 900"
            preserveAspectRatio="none"
          >
            <path
              className="track"
              d="M28 4V105C28 270 172 234 172 443S28 609 28 780Q28 890 100 896"
            />

            <path
              className="draw"
              id="career-curve"
              d="M28 4V105C28 270 172 234 172 443S28 609 28 780Q28 890 100 896"
            />
            <ellipse className="beacon" cx="100" cy="896" rx="7" ry="7" />
          </svg>
          {events.map(([title, org, date, copy]) => (
            <article key={title}>
              <small>{date}</small>
              <h3>{title}</h3>
              <strong>{org}</strong>
              <p>{copy}</p>
            </article>
          ))}
        </div>
      </section>
      <Certificates />
      <section className="honours feature">
        <h2>Achievements</h2>
        <div className="spotlight">
          <div className="medallion" aria-hidden="true">
            <Medal strokeWidth={1.3} />
          </div>
          <ol>
            {achievements.map((text, i) => (
              <li key={text}>
                <small>0{i + 1}</small>
                <span>{text}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <section className="journal feature">
        <h2>Technical writing</h2>
        {articles.map(([title, platform], i) => (
          <article key={title} onPointerMove={tilt} onPointerLeave={tilt}>
            <small>{categories[i]}</small>
            <External url={posts[i]}>
              <span>{title}</span>
              <small>
                {platform} · {i === 1 ? "Read article" : "Author profile"}{" "}
                <ArrowUpRight />
              </small>
            </External>
            <div className="folio" aria-hidden="true">
              <small>
                {platform} / 0{i + 1}
              </small>
              <b>{title}</b>
              <i />
            </div>
          </article>
        ))}
      </section>
    </>
  );
}
