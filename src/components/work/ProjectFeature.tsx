import Link from "next/link";
import type { WorkGridItem } from "@/lib/work-grid";
import { ProjectVisual } from "./ProjectVisual";

export function ProjectFeature({ item }: { item: WorkGridItem }) {
  const { project, description } = item;
  return (
    <article
      className="projectFeature"
      aria-labelledby={`project-${project.slug}`}
      data-reveal
    >
      <div className="gridVisual">
        <ProjectVisual project={project} />
      </div>
      <div className="projectFeatureCopy">
        <p className="projectType">{project.type}</p>
        <h2 id={`project-${project.slug}`}>
          <Link href={`/work/${project.slug}`}>{project.name}</Link>
        </h2>
        <p className="gridDescription">{description}</p>
        <ul className="gridTags" aria-label="Capabilities">
          {project.capabilities.map((capability) => (
            <li key={capability}>{capability}</li>
          ))}
        </ul>
        <Link className="companyAction" href={`/work/${project.slug}`}>
          View case study <span aria-hidden="true">↗</span>
        </Link>
      </div>
    </article>
  );
}
