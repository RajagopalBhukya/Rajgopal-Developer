import { Portrait } from "../components/Portrait";
import data from "../data/portfolio.json";
export default function Hero() {
  return (
    <Portrait>
      <div className="status">
        <i />
        Open to opportunities
      </div>
      <h1>
        <span className="name-first">{data.profile.firstName}</span>
        <br />
        <span className="name-last">{data.profile.lastName}</span>
        <em>.</em>
      </h1>
      <p className="role">
        {data.profile.designation[0]}
        <br />
        <span>{data.profile.location}</span>
      </p>
      <div className="actions">
        <a className="pill" href="/#projects">
          Explore my work
        </a>
        <a className="under" href="/resume.pdf" download>
          Download résumé
        </a>
      </div>
    </Portrait>
  );
}
