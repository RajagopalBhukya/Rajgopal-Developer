import {useEffect, useRef} from "react";
import data from "../data/beyond-development.json";

export default function LabProjects() {
  const section=useRef<HTMLElement>(null);
  const rail=useRef<HTMLDivElement>(null);
  useEffect(()=>{
    const outer=section.current!, track=rail.current!;
    const enabled=matchMedia("(min-width: 900px) and (min-height: 600px) and (prefers-reduced-motion: no-preference)");
    let request=0;
    function paint() {
      request=0;
      if (!enabled.matches) return;
      const distance=track.scrollWidth-track.clientWidth;
      track.scrollLeft=Math.min(distance,Math.max(0,68-outer.getBoundingClientRect().top));
    }
    function update() {if(!request) request=requestAnimationFrame(paint)}
    function resize() {
      outer.style.height=enabled.matches ? (track.scrollWidth-track.clientWidth+outer.firstElementChild!.getBoundingClientRect().height)+"px" : "";
      if(!enabled.matches) track.scrollLeft=0;
      update();
    }
    const observer=new ResizeObserver(resize);
    observer.observe(track);enabled.addEventListener("change",resize);
    window.addEventListener("scroll",update,{passive:true});resize();
    return ()=>{observer.disconnect();enabled.removeEventListener("change",resize);window.removeEventListener("scroll",update);cancelAnimationFrame(request)};
  },[]);
  const {personalProjects:p}=data.beyondDevelopment;
  return <section id="lab-projects" className="lab-projects" ref={section}><div className="lab-pin"><h2>{p.title}</h2><p>{p.description}</p>
    <div ref={rail} className="lab-rail">{p.projects.map(project=><article key={project.id}><small>{project.status}</small><h3>{project.name}</h3><p>{project.type}</p><p>{project.description}</p><p><strong>Technologies</strong><br/>{project.technologies.join(" · ")}</p><p><strong>Development focus</strong><br/>{project.focus.join(" · ")}</p></article>)}</div>
  </div></section>
}
