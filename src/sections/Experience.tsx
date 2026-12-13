import d from "../data/portfolio.json";
export default function Experience() {
  const standalone = location.pathname === "/experience/";
  const Heading = standalone ? "h1" : "h2";
  return (
    <section id="experience" className="background">
      <div className="wrap">
        <div className="bio-row">
          <Heading className={standalone ? "route-heading" : undefined}>Experience.</Heading>
          <div>
            {d.experience.map((e) => (
              <article key={e.role}>
                <small>
                  {e.startDate} – {e.endDate}
                </small>
                <h3>{e.role}</h3>
                <p>{e.company}</p>
                <p>{e.description}</p>
              </article>
            ))}
          </div>
        </div>
        <div className="bio-row">
          <h2>Education.</h2>
          <div>
            {d.education.map((e) => (
              <article key={e.degree}>
                <small>
                  {e.startYear} – {e.endYear}
                </small>
                <h3>{e.degree}</h3>
                <p>
                  {e.field} · {e.institution}
                </p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
