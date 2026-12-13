import d from "../data/portfolio.json";

const projectSources: Partial<Record<number, string>> = {
  2: "https://github.com/RajagopalBhukya/cricket-central-hub",
  3: "https://github.com/RajagopalBhukya/Audio-Aura",
};

export default function ProjectCard({
  project: p,
}: {
  project: (typeof d.projects)[number];
}) {
  const source = projectSources[p.id];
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
        {source && (
          <p className="project-links">
            <a href={source}>Source code for {p.name.split(" - ")[0]}</a>
          </p>
        )}
      </div>
    </article>
  );
}
