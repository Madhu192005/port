import portrait from "../../assets/madhu-portrait.webp";
import "@fontsource-variable/space-grotesk/index.css";
import "@fontsource/barlow-condensed/latin-600.css";
import {useLayoutEffect,useRef,useState} from "react";
import {Sun,Moon} from "lucide-react";
import {gsap} from "gsap";

export function Mark(){
  return <svg aria-hidden="true" viewBox="0 0 44 44" fill="currentColor"><path d="M0 36 12 4h8l3 14L36 4h8l-6 15h5L29 40l4-16h-5l4-9-14 15-3-15-7 21Z"/></svg>
}

export function Theme(){
  const [light,set]=useState(document.documentElement.dataset.theme==="light");
  function toggle(){
    const theme=light?"dark":"light";
    document.documentElement.dataset.theme=theme;
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content",light?"#131315":"#F4F4F0");
    try{localStorage.setItem("theme",theme)}catch{/* Private browsing */}
    set(!light);
  }
  return <button className="theme" aria-label={light?"Use dark mode":"Use light mode"} onClick={toggle}>{light?<Moon/>:<Sun/>}</button>
}

const roles="SOFTWARE DEVELOPER • AI ENGINEER • FULL STACK DEVELOPER • UI/UX DESIGNER • BUSINESS ANALYTICS • DIGITAL MARKETING • ";
function Ribbon(){
  return <svg className="wave" aria-hidden="true" viewBox="0 0 1600 350">
    <path id="flow" d="M-150 64 C300 36 365 198 810 155 S1260 240 1750 255" stroke="var(--ink)" strokeWidth="52" fill="none"/>
    <text dy="8" fill="var(--bg)" xmlSpace="preserve">
      <textPath href="#flow" startOffset="0" textLength="6000" lengthAdjust="spacingAndGlyphs">{roles.repeat(3)}</textPath>
    </text>
  </svg>
}

export function Hero({ready}:{ready:boolean}){
  const root=useRef<HTMLElement>(null);
  useLayoutEffect(()=>{
    if(!ready)return;
    const hero=root.current!, header=document.querySelector("header")!;
    let last=scrollY;
    function hide(){
      if(Math.abs(last-scrollY)<5)return;
      header.classList.toggle("away",scrollY>90 && scrollY>last);
      last=scrollY;
    }
    window.addEventListener("scroll",hide);
    const media=gsap.matchMedia();
    media.add("(prefers-reduced-motion:no-preference)",()=>{
      const art=hero.querySelector(".hero-portrait")!;
      const loop=gsap.to(".wave textPath",{attr:{startOffset:-2000},duration:28,repeat:-1,ease:"none"});
      const spin=gsap.to(".dial svg",{rotation:360,duration:18,repeat:-1,ease:"none"});
      const observer=new IntersectionObserver(([entry])=>{
        loop.paused(!entry.isIntersecting);
        spin.paused(!entry.isIntersecting);
      });
      observer.observe(hero);
      const x=gsap.quickTo(art,"x",{duration:.65});
      const y=gsap.quickTo(art,"y",{duration:.55});
      const speed=gsap.quickTo(loop,"timeScale",{duration:.65});
      let prev=scrollY;
      function scroll(){
        if(scrollY<hero.offsetHeight+100){
          y(scrollY*.06);
          loop.timeScale(1+Math.min(3,Math.abs(scrollY-prev)/18));
          speed(1);
        }
        prev=scrollY;
      }
      function move(e:PointerEvent){
        if(e.pointerType==="mouse")x((e.clientX/innerWidth-.5)*14)
      }
      const timeline=gsap.timeline({defaults:{duration:.65,ease:"power3.out"}});
      timeline.from(".nav-wrap",{y:-35,opacity:0})
        .from(".statement div",{yPercent:100,stagger:.09},.1)
        .from(".stage h1 i",{yPercent:115,stagger:.032},.28)
        .from(".hero-portrait",{clipPath:"inset(100% 0 0)",duration:.85},.6)
        .from(".wave",{y:95,opacity:0},.86)
        .from(".dial,.edition",{opacity:0},1.05)
        .call(()=>hero.addEventListener("pointermove",move));
      window.addEventListener("scroll",scroll);
      return ()=>{observer.disconnect();hero.removeEventListener("pointermove",move);window.removeEventListener("scroll",scroll)}
    });
    return ()=>{media.revert();window.removeEventListener("scroll",hide)}
  },[ready]);
  return <section ref={root} className="stage" id="top">
    <div className="statement"><div>Building software.</div><div>Exploring intelligence<span>.</span></div></div>
    <h1 aria-label="Madhusudhanan S">{["Madhu","Sudhanan"].map(word=><span aria-hidden="true" key={word}>{Array.from(word,(c,i)=><i key={i}>{c}</i>)}</span>)}</h1>
    <Ribbon/>
    <img className="hero-portrait" src={portrait} width="548" height="831" alt="Madhusudhanan S" fetchPriority="high" />
    <a className="dial" href="#work" aria-label="Scroll to projects" onPointerMove={e=>{
      if(e.pointerType!=="mouse")return;
      const r=e.currentTarget.getBoundingClientRect();
      e.currentTarget.style.translate=(e.clientX-r.left-r.width/2)*.2+"px "+(e.clientY-r.top-r.height/2)*.2+"px"
    }} onPointerLeave={e=>e.currentTarget.style.translate=""}>
      <svg viewBox="0 0 120 120" aria-hidden="true"><defs><path id="ring" d="M60 60m-47 0a47 47 0 1 1 94 0a47 47 0 1 1 -94 0"/></defs>
      <text><textPath href="#ring" textLength="293">EXPLORE WORK • EXPLORE WORK • </textPath></text></svg>
      <b>+</b>
    </a>
    <div className="edition">PORTFOLIO © 2026<br/><span>Trichy, India</span></div>
  </section>
}
