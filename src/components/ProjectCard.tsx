import d from "../data/portfolio.json";
export default function ProjectCard({
  project: p,
}: {
  project: (typeof d.projects)[number];
}) {
  return (
    <article className="project">
      <div className="project-copy">
        <h3>{p.name.split(" - ")[0]}</h3>
        <p>{p.description}</p>
        <details>
          <summary>Project details</summary>
          <p>{p.technologies.join(" · ")}</p>
          <ul>
            {p.features.map((f) => (
              <li key={f}>{f}</li>
            ))}
          </ul>
        </details>
      </div>
    </article>
  );
}
