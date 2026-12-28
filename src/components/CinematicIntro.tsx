import {useEffect, useRef} from "react";
import {Mark} from "./Hero";

export function CinematicIntro({onFinish}:{onFinish:()=>void}){
  const count=useRef<HTMLOutputElement>(null);
  useEffect(()=>{
    const start=performance.now();
    let frame=0;
    function tick(now:number){
      const value=Math.min(100,Math.floor((now-start)/13));
      if(count.current) count.current.value=String(value).padStart(3,"0");
      if(value<100) frame=requestAnimationFrame(tick);
    }
    frame=requestAnimationFrame(tick);
    const timer=setTimeout(onFinish,1800);
    function skip(e:KeyboardEvent){if(e.key==="Escape") onFinish()}
    window.addEventListener("keydown",skip);
    return ()=>{cancelAnimationFrame(frame);clearTimeout(timer);window.removeEventListener("keydown",skip)}
  },[onFinish]);
  return <div className="loader">
    <Mark/><strong>MADHUSUDHANAN</strong>
    <output ref={count} aria-hidden="true">000</output>
    <button onClick={onFinish}>Skip intro ↗</button>
  </div>
}
