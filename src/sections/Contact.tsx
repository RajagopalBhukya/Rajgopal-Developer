import { phone, digits, social } from "../data/contact";
import SocialLink from "../components/SocialLink";
export default function Contact() {
  return (
    <section className="wrap contact" id="contact">
      <h2>Get in touch.</h2>
      <p>Have a development role or a project in mind? Let’s talk.</p>
      <div className="actions">
        <a className="pill" href={"tel:+" + digits}>
          {phone}
        </a>
        {social.map((link) => (
          <SocialLink key={link.name} {...link} />
        ))}
      </div>
    </section>
  );
}
