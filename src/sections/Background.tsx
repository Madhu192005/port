import { ChevronDown, Award, Sparkles } from "lucide-react";
import {
  education,
  experience,
  services,
  certs,
  achievements,
  articles,
} from "../content";
import { Label } from "../components/UI";
import { ServiceArt } from "../components/ServiceArt";
import { lazy, Suspense } from "react";
const SkillShowcase = lazy(() =>
  import("../components/SkillShowcase").then((module) => ({
    default: module.SkillShowcase,
  })),
);
function DeferredSkills() {
  return (
    <div id="skills">
      <Suspense
        fallback={
          <div className="section wrap" aria-label="Skills loading">
            Loading skills…
          </div>
        }
      >
        <SkillShowcase />
      </Suspense>
    </div>
  );
}
export default function Background() {
  return (
    <>
      <section id="about" className="section wrap">
        <Label>About me</Label>
        <div className="split">
          <h2>
            Behind the work<span>.</span>
          </h2>
          <div className="prose">
            <p>
              I’m Madhusudhanan, a Computer Science and Business Systems
              graduate from Saranathan College of Engineering. My interests span
              software engineering, artificial intelligence, business analytics,
              UI/UX design and digital marketing.
            </p>
            <p>
              I enjoy building practical applications, exploring emerging
              technologies and solving problems through technology. My projects
              range from AI assistants and inventory systems to machine
              learning, systems programming and digital experiences.
            </p>
          </div>
        </div>
      </section>
      <section id="services" className="section wrap services-section">
        <Label>What I do</Label>
        <h2>
          Services<span>.</span>
        </h2>
        <div className="service-grid">
          <aside aria-hidden="true" className="launch-lane">
            <div className="launch-window">
              <svg
                width="100%"
                height="100%"
                viewBox="0 0 100 100"
                preserveAspectRatio="none"
                fill="none"
              >
                <path
                  className="launch-route"
                  d="M50 99 C5 80 94 71 55 53 S16 19 54 1"
                  pathLength="1"
                  stroke="#458eff"
                  strokeDasharray="1"
                  strokeDashoffset="1"
                  vectorEffect="non-scaling-stroke"
                />
              </svg>
              <svg
                className="scroll-rocket"
                width="32"
                height="72"
                viewBox="0 0 32 72"
              >
                <defs>
                  <linearGradient id="plume" x2="0" y2="1">
                    <stop stopColor="#0c54ff" />
                    <stop offset="1" stopColor="#80dcff" stopOpacity="0" />
                  </linearGradient>
                </defs>
                <path d="M11 31H21L16 72Z" fill="url(#plume)" />
                <path
                  d="M10 17L2 30V36L13 28H19L30 36V30L22 17Z"
                  fill="#1356ff"
                />
                <path
                  d="M16 1Q4 14 11 30H21Q28 14 16 1Z"
                  fill="white"
                  stroke="#1356ff"
                  strokeWidth="1.6"
                />
                <path d="M11 10L16 1 21 10Z" fill="#1356ff" />
                <circle cx="16" cy="17" r="3.2" fill="#1356ff" />
              </svg>
            </div>
          </aside>
          {services.map(([title, desc], i) => (
            <div key={title}>
              <article className="service-card">
                <ServiceArt index={i} />
                <span className="service-number">0{i + 1}</span>
                <h3>{title}</h3>
                <p>{desc}</p>
              </article>
            </div>
          ))}
        </div>
      </section>
      <DeferredSkills />
      <section id="experience" className="section wrap">
        <Label>Background</Label>
        <h2>
          Experience & education<span>.</span>
        </h2>
        <div className="timeline">
          {experience.map(([role, org, date, desc]) => (
            <div key={role}>
              <article>
                <small>{date}</small>
                <div>
                  <h3>{role}</h3>
                  <strong>{org}</strong>
                  <p>{desc}</p>
                </div>
              </article>
            </div>
          ))}
          <article>
            <small>{education[2]}</small>
            <div>
              <h3>{education[0]}</h3>
              <strong>{education[1]}</strong>
              <p>{education[3]}</p>
            </div>
          </article>
        </div>
        <details className="disclosure">
          <summary>
            Certifications <ChevronDown size={18} />
          </summary>
          <div className="credential-grid">
            {certs.map((name, i) => (
              <article className="credential-card" key={name}>
                <span className="credential-logo" aria-hidden="true">
                  {i === 2 || i === 3 ? (
                    <img
                      src={
                        import.meta.env.BASE_URL +
                        "icons/" +
                        (i === 2 ? "hubspot" : "accenture") +
                        ".svg"
                      }
                      alt=""
                      width="26"
                      height="26"
                    />
                  ) : null}
                  {["ORACLE", "IBM", "HubSpot", "Accenture"][i]}
                </span>
                <Award size={18} />
                <p>{name}</p>
              </article>
            ))}
          </div>
        </details>
        <details className="disclosure">
          <summary>
            Achievements <ChevronDown size={18} />
          </summary>
          <div className="writing-grid">
            {achievements.map((name) => (
              <article className="writing-card" key={name}>
                <Sparkles className="award-spark" size={17} />
                <p>{name}</p>
              </article>
            ))}
          </div>
        </details>
        <details className="disclosure">
          <summary>
            Technical writing <ChevronDown size={18} />
          </summary>
          <div className="writing-grid">
            {articles.map(([title, platform]) => (
              <article className="writing-card" key={title}>
                <svg
                  className="article-paper"
                  aria-hidden="true"
                  viewBox="0 0 24 26"
                  width="19"
                  height="21"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  fill="white"
                  strokeLinejoin="round"
                >
                  <path d="M3 1H15L21 7V25H3ZM15 1V7H21" />
                  <path
                    className="article-ink"
                    pathLength="1"
                    d="M6 7h6M6 11h12M6 15h12M6 19h8"
                  />
                </svg>
                <p>
                  {title}
                  <small>{platform}</small>
                </p>
              </article>
            ))}
          </div>
        </details>
      </section>
    </>
  );
}
