import { getTranslator } from "@/lib/translations";
import { type Locale, localizedPath } from "@/lib/i18n";
import Link from "next/link";
import type { WorkGridItem } from "@/lib/work-grid";
import { ProjectVisual } from "./ProjectVisual";
export function ProjectFeature({
  item,
  locale = "en",
}: {
  item: WorkGridItem;
} & {
  locale?: Locale;
}) {
  const t = getTranslator(locale);
  const { project, description } = item;
  return (
    <article
      className="projectFeature"
      aria-labelledby={`project-${project.slug}`}
      data-reveal
    >
      <div className="gridVisual">
        <ProjectVisual project={project} locale={locale} />
      </div>
      <div className="projectFeatureCopy">
        <p className="projectType">{t(project.type)}</p>
        <h2 id={`project-${project.slug}`}>
          <Link href={localizedPath(`/work/${project.slug}`, locale)}>
            {t(project.name)}
          </Link>
        </h2>
        <p className="gridDescription">{t(description)}</p>
        <ul className="gridTags" aria-label={t("Capabilities")}>
          {project.capabilities.map((capability) => (
            <li key={capability}>{t(capability)}</li>
          ))}
        </ul>
        <Link
          className="companyAction"
          href={localizedPath(`/work/${project.slug}`, locale)}
        >
          {t("View case study ")}
          <span aria-hidden="true">{"\u2197"}</span>
        </Link>
      </div>
    </article>
  );
}
