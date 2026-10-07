import Link from "next/link";
import { CompanyPage, PageClosing } from "@/components/pages/CompanyPage";
import { getNextProject, type Project } from "@/lib/projects";
import { ProjectVisual } from "./ProjectVisual";
import "./work.css";

export function CaseStudy({ project }: { project: Project }) {
  const next = getNextProject(project.slug);
  return (
    <CompanyPage route={project.slug}>
      <div className="portfolioPage">
        <section className="shell companyHero caseHero">
          <Link className="caseBack" href="/work" data-reveal>
            ← All work
          </Link>
          <p className="eyebrow" data-reveal>
            {project.status}
          </p>
          <h1 data-reveal>{project.name}</h1>
          <div className="caseHeroSummary" data-reveal>
            <p>{project.type}</p>
            <p>{project.summary}</p>
          </div>
        </section>
        <div className="shell caseMainVisual" data-reveal>
          <ProjectVisual project={project} detail />
        </div>
        <section
          className="shell caseOverview companySection"
          aria-labelledby="overview-title"
        >
          <aside className="caseFacts" aria-label="Project facts" data-reveal>
            <dl>
              <div>
                <dt>Project</dt>
                <dd>{project.name}</dd>
              </div>
              <div>
                <dt>Format</dt>
                <dd>{project.status}</dd>
              </div>
              {project.role && (
                <div>
                  <dt>DaraSoft’s role</dt>
                  <dd>{project.role}</dd>
                </div>
              )}
              {project.stack && (
                <div>
                  <dt>Technology</dt>
                  <dd>{project.stack.join(" · ")}</dd>
                </div>
              )}
            </dl>
          </aside>
          <div className="caseNarrative">
            <div data-reveal>
              <p className="sectionMarker">Overview</p>
              <h2 id="overview-title">
                {project.problem
                  ? "A connected view of fleet operations."
                  : "The project at a glance."}
              </h2>
              <p>{project.overview}</p>
            </div>
            {project.problem && (
              <div data-reveal>
                <h3>The business problem</h3>
                <p>{project.problem}</p>
              </div>
            )}
            {project.approach && (
              <div data-reveal>
                <h3>Our approach</h3>
                <p>{project.approach}</p>
              </div>
            )}
          </div>
        </section>
        {project.built && (
          <section className="caseScope">
            <div className="shell companySection">
              <div className="scopeHeading" data-reveal>
                <p className="sectionMarker">The product scope</p>
                <h2>
                  From daily operations
                  <br />
                  to a planning perspective.
                </h2>
                <p>Areas represented in the platform concept.</p>
              </div>
              <div className="scopeRows">
                {project.built.map((item, i) => (
                  <div className="scopeRow" key={item.title} data-reveal>
                    <span>0{i + 1}</span>
                    <h3>{item.title}</h3>
                    <p>{item.text}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}
        {project.decisions && (
          <section className="shell companySection decisionLayout">
            <div data-reveal>
              <p className="sectionMarker">UX / Product decisions</p>
              <h2>
                Give each kind
                <br />
                of work its place.
              </h2>
              <div className="productAreas" aria-label="Related product areas">
                <span>Operations</span>
                <i aria-hidden="true">↔</i>
                <span>Records</span>
                <i aria-hidden="true">↔</i>
                <span>Planning</span>
              </div>
            </div>
            <div>
              {project.decisions.map((item) => (
                <div className="decision" key={item.title} data-reveal>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </div>
              ))}
            </div>
          </section>
        )}
        <section className="caseCapabilities">
          <div className="shell" data-reveal>
            <h2>Key capabilities</h2>
            <ul>
              {project.capabilities.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </section>
        <section className="shell companySection outcomeLayout" data-reveal>
          <p className="sectionMarker">
            {project.outcome
              ? "Outcome / Concept stage"
              : "Case study in preparation"}
          </p>
          <h2>
            {project.outcome
              ? "A product direction.\nA clear scope."
              : "A closer look\nis on the way."}
          </h2>
          <p>
            {project.outcome ??
              "This is a project preview. A detailed delivery narrative, verified product screenshots and any confirmed outcomes can be added here when available."}
          </p>
        </section>
        <nav className="nextProject" aria-label="Next project">
          <div className="shell" data-reveal>
            <p className="sectionMarker">Next project</p>
            <Link href={`/work/${next.slug}`}>
              <span>{next.name}</span>
              <span aria-hidden="true">↗</span>
            </Link>
            <p>{next.type}</p>
          </div>
        </nav>
        <PageClosing title="Have a product in mind?">
          Tell us about the work your software needs to support.
        </PageClosing>
      </div>
    </CompanyPage>
  );
}
