import d from "../data/portfolio.json";
import { phone, digits, social } from "../data/contact";
import { pages } from "../data/navigation";
import SocialLink from "./SocialLink";
export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-grid">
          <div>
            <a className="footer-name" href="/">
              {d.profile.name}
            </a>
            <p>
              {d.profile.designation[0]}
              <br />
              {d.profile.location}
            </p>
          </div>
          <nav aria-label="Footer navigation">
            {pages.map(([name, path]) => (
              <a key={path} href={path}>
                {name}
              </a>
            ))}
          </nav>
          <div className="connections">
            <a href={"tel:+" + digits}>{phone}</a>
            {social.map((link) => (
              <SocialLink key={link.name} {...link} />
            ))}
          </div>
        </div>
        <div className="footer-end">
          <span>
            © {new Date().getFullYear()} {d.profile.name}
          </span>
          <a href="#top">Back to top ↑</a>
        </div>
      </div>
    </footer>
  );
}
