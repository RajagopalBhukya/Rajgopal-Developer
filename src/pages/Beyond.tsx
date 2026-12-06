import type { ReactNode } from "react";
import source from "../data/beyond-development.json";
import { whatsapp } from "../data/contact";
import PortraitStory from "../components/PortraitStory";
import LabProjects from "../components/LabProjects";
import "./beyond.css";
const d = source.beyondDevelopment;
function Tags({ items }: { items: string[] }) {
  return (
    <ul className="lab-tags">
      {items.map((x) => (
        <li key={x}>{x}</li>
      ))}
    </ul>
  );
}
function Section({
  title,
  description,
  children,
}: {
  title: string;
  description?: string;
  children: ReactNode;
}) {
  return (
    <section className="lab-section">
      <div className="lab-lead">
        <h2>{title}</h2>
        {description && <p>{description}</p>}
      </div>
      <div>{children}</div>
    </section>
  );
}
export default function Beyond() {
  const settings = d.displaySettings;
  return (
    <div className="labs">
      <PortraitStory />
      <Section title={d.eyebrow} description={d.hero.description}>
        <h3>{d.about.title}</h3>
        <p>{d.about.description}</p>
        <p>{d.about.extendedDescription}</p>
        <Tags items={d.about.focusAreas} />
      </Section>
      <Section
        title={d.developmentApproach.title}
        description={d.developmentApproach.description}
      >
        <p>{d.developmentApproach.approach}</p>
        <ol className="lab-steps">
          {d.developmentApproach.workflow.map((s) => (
            <li key={s.step}>
              <h3>{s.title}</h3>
              <p>{s.description}</p>
            </li>
          ))}
        </ol>
      </Section>
      <Section title="What I build">
        <div className="lab-grid">
          {d.specializations.map((s) => (
            <article key={s.id}>
              <small>{s.category}</small>
              <h3>{s.title}</h3>
              <p>{s.description}</p>
              <Tags items={s.services} />
            </article>
          ))}
        </div>
      </Section>
      {settings.showCreativeLabs && (
        <Section
          title={d.creativeCapabilities.title}
          description={d.creativeCapabilities.description}
        >
          {d.creativeCapabilities.categories.map((c) => (
            <details key={c.name}>
              <summary>{c.name}</summary>
              <p>{c.technologies.join(" · ")}</p>
              <Tags items={c.technique} />
            </details>
          ))}
        </Section>
      )}
      {settings.showAIWorkflow && (
        <Section
          title={d.aiToolsAndCreativeWorkflow.title}
          description={d.aiToolsAndCreativeWorkflow.description}
        >
          {d.aiToolsAndCreativeWorkflow.tools.map((t) => (
            <details key={t.name}>
              <summary>{t.name}</summary>
              <p>{t.category}</p>
              <Tags items={t.usage} />
            </details>
          ))}
        </Section>
      )}
      {settings.showIndependentWorks && settings.showPersonalProjects && (
        <LabProjects />
      )}
      {settings.showServices && (
        <Section title={d.services.title} description={d.services.subtitle}>
          {d.services.items.map((s) => (
            <details key={s.id}>
              <summary>{s.title}</summary>
              <p>{s.description}</p>
              <Tags items={s.deliverables} />
              <a
                className="under"
                href={
                  whatsapp +
                  "?text=" +
                  encodeURIComponent(
                    "Hi Rajagopal, I would like to discuss " + s.title + ".",
                  )
                }
              >
                {d.services.cta.buttonText}
              </a>
            </details>
          ))}
        </Section>
      )}
      {settings.showRemoteCollaborations && (
        <Section
          title={d.remoteWorkAndCollaboration.title}
          description={d.remoteWorkAndCollaboration.description}
        >
          <Tags items={d.remoteWorkAndCollaboration.availability} />
          {d.remoteWorkAndCollaboration.collaborationTypes.map((c) => (
            <article key={c.title}>
              <h3>{c.title}</h3>
              <p>{c.description}</p>
            </article>
          ))}
        </Section>
      )}
      <Section title={d.projectProcess.title}>
        <ol className="lab-steps">
          {d.projectProcess.steps.map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ol>
      </Section>
      <section id="lab-contact" className="lab-close">
        <small>{d.contactCTA.availabilityText}</small>
        <h2>{d.contactCTA.title}</h2>
        <p>{d.contactCTA.description}</p>
        <div className="actions">
          <a className="pill" href={whatsapp}>
            {d.contactCTA.primaryButton.label}
          </a>
          <a className="under" href="#lab-projects">
            {d.contactCTA.secondaryButton.label}
          </a>
          <a href={d.contactCTA.linkedin}>LinkedIn</a>
          <a href={d.contactCTA.github}>GitHub</a>
        </div>
      </section>
    </div>
  );
}
