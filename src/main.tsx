import { ArrowDown } from "lucide-react";
import { createRoot } from "react-dom/client";
import { useCallback, useEffect, useState, useRef } from "react";
import {
  ArrowUpRight,
  ArrowUp,
  Menu,
  X,
  FileText,
  MapPin,
  Copy,
  Check,
  Mail,
  LinkedinIcon,
} from "./components/icons";
import { profile } from "./content";
import { ResumeList } from "./components/ResumeList";
import { Label, Modal, External } from "./components/UI";

import Projects from "./sections/Projects";
import Background from "./sections/Background";
import Activity from "./sections/Activity";
import { CinematicIntro } from "./components/CinematicIntro";
import { ScrollMotion } from "./components/ScrollMotion";
import "./styles.css";
import {Hero, Mark, Theme} from "./components/Hero";
import "./phase.css";
const links = [
  ["Work", "work"],
  ["Skills", "skills"],
  ["About", "about"],
  ["Experience", "experience"],
  ["Contact","contact"],
];
function Social() {
  return (
    <div className="social">
      <External url={profile.github}>
        <svg
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M12 .9A11.1 11.1 0 0 0 8.5 22.5c.55.1.75-.24.75-.53v-2.1c-3.05.65-3.7-1.3-3.7-1.3-.5-1.25-1.22-1.58-1.22-1.58-1-.68.08-.67.08-.67 1.1.08 1.69 1.13 1.69 1.13.98 1.68 2.57 1.2 3.2.92.1-.72.39-1.2.7-1.48-2.44-.28-5.02-1.22-5.02-5.46 0-1.2.43-2.18 1.13-2.95-.11-.28-.49-1.4.11-2.91 0 0 .92-.3 3.02 1.12a10.4 10.4 0 0 1 5.5 0c2.1-1.42 3.02-1.12 3.02-1.12.6 1.51.22 2.63.11 2.91.71.77 1.13 1.76 1.13 2.95 0 4.25-2.6 5.18-5.06 5.46.4.35.75 1.03.75 2.06v3.02c0 .3.2.64.76.53A11.1 11.1 0 0 0 12 .9Z" />
        </svg>{" "}
        GitHub <ArrowUpRight />
      </External>
      <External url={profile.linkedin}>
        <LinkedinIcon /> LinkedIn <ArrowUpRight />
      </External>
    </div>
  );
}
function Brand() {
  return (
    <a className="brand" href="#top" aria-label="Madhu home">
      <Mark/><small>Developer &amp; Designer</small>
    </a>
  );
}
function App() {
  const [intro, setIntro] = useState(() => {
      try {
        return (
          !sessionStorage.getItem("madhu-intro") &&
          !location.hash &&
          !matchMedia("(prefers-reduced-motion: reduce)").matches
        );
      } catch {
        return false;
      }
    }),
    [menu, setMenu] = useState(false),
    [resume, setResume] = useState(false),
    [copied, setCopied] = useState(""),
    [active, setActive] = useState("");
  const menuBtn = useRef<HTMLButtonElement>(null);
  const finishIntro = useCallback(() => setIntro(false), []);
  useEffect(() => {
    if (!intro) return;
    try {
      sessionStorage.setItem("madhu-intro", "1");
    } catch {
      /* Storage is optional. */
    }
  }, [intro]);
  useEffect(() => {
    const io = new IntersectionObserver(
      (es) => {
        for (const e of es) if (e.isIntersecting) setActive(e.target.id);
      },
      { rootMargin: "-10% 0px -65% 0px" },
    );
    [...links, ["","top"],["","services"],["","resume"],["","github"]].forEach(([, id]) => io.observe(document.getElementById(id)!));
    return () => io.disconnect();
  }, []);
  useEffect(() => {
    if (!menu) return;
    function key(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setMenu(false);
        menuBtn.current?.focus();
      }
    }
    function resize() {
      if (innerWidth > 800) setMenu(false);
    }
    window.addEventListener("keydown", key);
    window.addEventListener("resize", resize);
    return () => {
      window.removeEventListener("keydown", key);
      window.removeEventListener("resize", resize);
    };
  }, [menu]);
  async function copy() {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied("Email copied");
    } catch {
      setCopied("Select the email address to copy it.");
    }
  }
  return (
    <>
      {intro && <CinematicIntro onFinish={finishIntro} />}
      <div inert={intro}>
        {!intro && <ScrollMotion />}
        <a className="skip" href="#main">
          Skip to content
        </a>
        <header>
          <div className="nav-wrap wrap">
            <Brand />
            <nav className="desktop" aria-label="Primary">
              {links.filter(([,id]) => id !== "contact").map(([name, id]) => (
                <a
                  aria-label={name} key={id}
                  href={"#" + id}
                  aria-current={active === id ? "location" : undefined}
                  className={active === id ? "current" : ""}
                >
                  <span aria-hidden="true">{Array.from(name,(c,i)=><i key={i} data-char={c} style={{transitionDelay:i*18+"ms"}}>{c}</i>)}</span>
                </a>
              ))}
            </nav>
            <div className="header-actions">
              <Theme/>
              <a className="contact-nav" href="#contact" onClick={() => setMenu(false)}>Contact <ArrowDown aria-hidden="true"/></a>
              <button
                ref={menuBtn}
                aria-expanded={menu}
                aria-controls="mobile-nav"
                aria-label="Toggle navigation"
                className="mobile-toggle iconbtn"
                onClick={() => setMenu(!menu)}
              >
                {menu ? <X /> : <Menu />}
              </button>
            </div>
          </div>
          {menu && (
            <nav
              id="mobile-nav"
              aria-label="Mobile navigation"
              className="mobile-menu-open"
            >
              {[...links, ["Services","services"],["Résumés","resume"]].map(([n, id]) => (
                <a key={id} href={"#" + id} onClick={() => setMenu(false)}>
                  {n}
                </a>
              ))}
            </nav>
          )}
        </header>
        <main id="main">
          <Hero ready={!intro}/>
          <section className="bio wrap">
            <div>

              <h2>Madhusudhanan S</h2>
              <p className="occupations">
                Software Developer <span>|</span> AI Enthusiast <span>|</span>{" "}
                Digital Creator
              </p>
              <p className="summary-copy">
                A Computer Science and Business Systems graduate passionate
                about software development, artificial intelligence and creating
                meaningful digital experiences. I enjoy building practical
                applications and solving real-world problems through technology.
              </p>
              <button className="primary" onClick={() => setResume(true)}>
                <FileText size={17} /> View Resume
              </button>
            </div>
          </section>
          <Projects />
          <Background />
          <Activity />
          <section id="resume" className="section wrap">
            <Label>Downloads</Label>
            <h2>
              Résumés<span>.</span>
            </h2>
            <ResumeList />
          </section>
          <section className="contact-section" id="contact">
            <div className="wrap">
              <Label>Contact</Label>
              <h2>
                Let's build something together<span>.</span>
              </h2>
              <div className="contact-line">
                <a href={"mailto:" + profile.email}>
                  <svg
                    className="mail-flight"
                    aria-hidden="true"
                    width="110"
                    height="42"
                    viewBox="0 0 110 42"
                    fill="none"
                    stroke="#1555f5"
                  >
                    <path
                      className="flight-route"
                      pathLength="1"
                      d="M3 36Q21 4 43 21T94 11"
                      strokeDasharray=".045 .045"
                    />
                    <path
                      className="plane"
                      fill="white"
                      strokeWidth="1.6"
                      strokeLinejoin="round"
                      d="M-10 -7L11 0 -10 7 -6 0ZM-6 0H11"
                    />
                  </svg>
                  <Mail />
                  {profile.email}
                </a>
                <button
                  className="iconbtn"
                  onClick={copy}
                  aria-label="Copy email"
                >
                  {copied === "Email copied" ? <Check /> : <Copy />}
                </button>
              </div>
              <small role="status">{copied}</small>
              <Social />
              <p className="place">
                <MapPin size={14} />
                {profile.location}
              </p>
            </div>
          </section>
        </main>
        <footer className="wrap">
          <Brand />
          <span>© {new Date().getFullYear()} Madhusudhanan S</span>
          <a href="#top">
            Back to top <ArrowUp size={15} />
          </a>
        </footer>
        {resume && (
          <Modal title="Choose a résumé" onClose={() => setResume(false)}>
            <ResumeList />
          </Modal>
        )}
      </div>
    </>
  );
}
createRoot(document.getElementById("root")!).render(<App />);
