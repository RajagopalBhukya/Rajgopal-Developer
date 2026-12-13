import { useEffect,useState,useRef } from "react";
import { motion, useReducedMotion, useInView } from "framer-motion";
import useFilmScroll from "../hooks/useFilmScroll";
import FilmFrames from "../components/FilmFrames";
import d from "../data/portfolio.json";
const groups = [
  ["Frontend", d.skills.frontend],
  ["Backend", d.skills.backend],
  ["Databases", d.skills.database],
  ["AI integration", d.skills.aiTools],
  ["Developer tools", d.skills.tools],
  ["Development practices", d.skills.developmentPractices],
] as const;
export default function Skills() {
  const standalone = location.pathname === "/skills/";
  const Heading = standalone ? "h1" : "h2";
  const section = useRef<HTMLElement>(null),
    scene = useRef<HTMLDivElement>(null);
  const preference=useReducedMotion();
  const [calm,setCalm]=useState(false);
  useEffect(()=>setCalm(!!preference),[preference]);
  const 
    near = useInView(section, { margin: "200px", once: true });

  const {
    chapter: index,
    choose,
    frame,
  } = useFilmScroll(section, scene, groups.length, calm);
  return (
    <section
      id="expertise"
      className={"skills " + (calm ? "quiet" : "")}
      ref={section}
    >
      <div className="skill-scene" ref={scene}>
        <img
          className="skill-bg"
          src="/media/skills-poster.webp"
          alt=""
          loading="lazy"
        />
        {near && !calm && <FilmFrames frame={frame} />}
        <div className="skill-tone" />
        <div className="skills-inner">
          <div className="film-heading">
            <Heading className={standalone ? "route-heading" : undefined}>Skills</Heading>
          </div>
          <div className="skill-copy">
            <motion.div
              key={index}
              initial={calm ? false : { opacity: 0.4, y: 9 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.23 }}
            >
              <h3>{groups[index][0]}</h3>
              <p>
                {groups[index][1]
                  .map((t) => (typeof t === "string" ? t : t.name))
                  .join(" · ")}
              </p>
            </motion.div>
          </div>
          <div className="skill-nav" aria-label="Skill chapters">
            {groups.map(([name], i) => (
              <button
                key={name}
                aria-label={"Go to " + name}
                aria-pressed={i === index}
                onClick={() => choose(i)}
              >
                {name}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
