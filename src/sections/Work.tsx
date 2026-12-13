import d from "../data/portfolio.json";
import ProjectCard from "../components/ProjectCard";
export default function Work() {
  const standalone = location.pathname === "/work/";
  const Heading = standalone ? "h1" : "h2";
  return (
    <section className="projects wrap" id="projects">
      <Heading className={standalone ? "route-heading" : undefined}>Work</Heading>
      <div className="project-grid">
        {d.projects.map((p) => (
          <ProjectCard key={p.id} project={p} />
        ))}
      </div>
    </section>
  );
}
