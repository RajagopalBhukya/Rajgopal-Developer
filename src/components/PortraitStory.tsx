import { useEffect, useRef } from "react";
import source from "../data/beyond-development.json";
import PortraitLayer from "./PortraitLayer";

const d = source.beyondDevelopment;
const clamp = (value: number) => Math.max(0, Math.min(1, value));

export default function PortraitStory() {
  const story = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = story.current!, scene = stage.current!;
    const panels = Array.from(scene.querySelectorAll<HTMLElement>(".story-panel"));
    const preference = matchMedia("(prefers-reduced-motion: reduce)");
    let pending = 0;
    let visible = true;

    function paint() {
      pending = 0;
      const reduced = preference.matches;
      const top = parseFloat(getComputedStyle(scene).top) || 0;
      const travel = Math.max(1, section.offsetHeight - scene.offsetHeight);
      const progress = clamp((top - section.getBoundingClientRect().top) / travel);
      scene.style.setProperty("--reveal", (100 * (1 - progress)) + "%");
      scene.style.setProperty("--progress", String(progress));
      panels.forEach((panel, i) => {
        // Separate the exit and entrance windows so neighboring titles never overlap.
        const enter = i === 0 ? 1 : clamp((progress - i / 3) * 12);
        const leave = i === panels.length - 1 ? 0 : clamp((progress - (i + 1) / 3 + 1 / 12) * 12);
        const amount = reduced ? 1 : enter * (1 - leave);
        panel.inert = !reduced && amount < .05;
        panel.style.visibility = amount > 0 ? "visible" : "hidden";
        panel.style.setProperty("--amount", String(amount));
        panel.style.setProperty("--rise", (reduced ? 0 : (1 - enter) * 38 - leave * 20) + "px");
        panel.style.setProperty("--mask", (reduced ? 0 : (1 - enter) * 100) + "%");
      });
    }
    function schedule() {
      if (visible && !pending) pending = requestAnimationFrame(paint);
    }
    // The cursor lens shares the cyborg image with the independent scroll mask.
    const portrait = scene.querySelector<HTMLElement>(".story-portrait")!;
    let pointerFrame = 0;
    let pointerX = 0, pointerY = 0;
    function drawLens() {
      pointerFrame = 0;
      const rect = portrait.getBoundingClientRect();
      portrait.style.setProperty("--lens-x", (pointerX - rect.left) + "px");
      portrait.style.setProperty("--lens-y", (pointerY - rect.top) + "px");
      portrait.dataset.lens = "open";
    }
    function moveLens(event: PointerEvent) {
      pointerX = event.clientX;
      pointerY = event.clientY;
      if (!pointerFrame) pointerFrame = requestAnimationFrame(drawLens);
    }
    function hideLens() {
      cancelAnimationFrame(pointerFrame);
      pointerFrame = 0;
      delete portrait.dataset.lens;
    }
    function releaseLens(event: PointerEvent) {
      if (event.pointerType !== "mouse") hideLens();
    }
    scene.addEventListener("pointermove", moveLens, {passive:true});
    scene.addEventListener("pointerdown", moveLens, {passive:true});
    scene.addEventListener("pointerleave", hideLens);
    scene.addEventListener("pointercancel", hideLens);
    scene.addEventListener("pointerup", releaseLens);
    window.addEventListener("blur", hideLens);
    const bounds = new ResizeObserver(schedule);
    bounds.observe(scene);
    bounds.observe(section);
    const visibility = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      schedule();
    });
    visibility.observe(section);
    window.addEventListener("scroll", schedule, {passive: true});
    preference.addEventListener("change", paint);
    paint();
    return () => {
      hideLens();
      scene.removeEventListener("pointermove", moveLens);
      scene.removeEventListener("pointerdown", moveLens);
      scene.removeEventListener("pointerleave", hideLens);
      scene.removeEventListener("pointercancel", hideLens);
      scene.removeEventListener("pointerup", releaseLens);
      window.removeEventListener("blur", hideLens);
      cancelAnimationFrame(pending);
      bounds.disconnect();
      visibility.disconnect();
      window.removeEventListener("scroll", schedule);
      preference.removeEventListener("change", paint);
    };
  }, []);

  return <section className="portrait-story" ref={story} aria-label={d.sectionTitle}>
    <div className="story-stage" ref={stage}>
      <div className="story-portrait" role="img" aria-label="Rajagopal Bhukya’s portrait transforms into his cyborg portrait as you scroll.">
        <PortraitLayer />
        <div className="story-cyborg"><PortraitLayer cyborg /></div>
      </div>
      <div className="story-panel story-cover">
        <small>{d.sectionSubtitle}</small><h1>{d.sectionTitle.split(" ").map(word=><span key={word}>{word}</span>)}</h1><p>{d.hero.highlight}</p>
        <div className="actions"><a className="pill" href="#lab-projects">{d.hero.primaryCTA.label}</a><a className="under" href="#lab-contact">{d.hero.secondaryCTA.label}</a></div>
      </div>
      <div className="story-panel story-copy"><small>{d.eyebrow}</small><h2>{d.about.title}</h2><p>{d.about.description}</p></div>
      <div className="story-panel story-copy"><small>{d.sectionTitle}</small><h2>{d.developmentApproach.title}</h2><p>{d.developmentApproach.approach}</p></div>
      <div className="story-progress" aria-hidden="true"><i/></div>
    </div>
  </section>;
}
