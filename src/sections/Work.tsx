import d from "../data/portfolio.json";
import ProjectCard from "../components/ProjectCard";
export default function Work() {
  return (
    <section className="projects wrap" id="projects">
      <h2>Work</h2>
      <div className="project-grid">
        {d.projects.map((p) => (
          <ProjectCard key={p.id} project={p} />
        ))}
      </div>
    </section>
  );
}
