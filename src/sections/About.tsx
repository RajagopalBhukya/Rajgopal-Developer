export default function About() {
  const standalone = location.pathname === "/about/";
  const Heading = standalone ? "h1" : "h2";
  return (
    <section className="about wrap" id="about">
      <Heading className={standalone ? "route-heading" : undefined}>About me.</Heading>
      <div>
        <p>
          I’m Rajagopal Bhukya, a software developer in Hyderabad. My work spans responsive
          web design, front end development with React and TypeScript, and Java full stack
          development with Spring Boot and MySQL.
        </p>
        <p>
          I build and test REST API integrations with Postman, and explore AI-assisted
          development workflows. My projects include an HR management portal, a box cricket
          booking flow, and the Audio Aura storefront.
        </p>
        {standalone && (
          <div className="about-answers">
            <h2>What roles am I open to?</h2>
            <p>
              I’m open to software engineer, software developer, front-end developer and
              web developer roles, as well as Java full stack projects. I’m available for
              full-time and remote roles and freelance development.
            </p>
            <h2>Where can I see my work?</h2>
            <p>
              The <a href="/work/">software projects</a> page explains what each project
              does and links to source code and demos where available. I also go by
              Raj or Rajgopal.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
