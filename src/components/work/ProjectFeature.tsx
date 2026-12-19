import { getTranslator } from "@/lib/translations";
import { type Locale, localizedPath } from "@/lib/i18n";
import Link from "next/link";
import type { WorkGridItem } from "@/lib/work-grid";
import { ProjectVisual } from "./ProjectVisual";
import "./work-grid.css";
import "./project-card.css";
export function ProjectFeature({
  item,
  headingLevel = 2,
  wide = false,
  compact = false,
  locale = "en",
}: {
  item: WorkGridItem;
  /** Large horizontal card, used for Darasoft products. */
  wide?: boolean;
  /** Small card for dense grids: name and type only. */
  compact?: boolean;
  /** Depends on where the card sits in the page outline. */
  headingLevel?: 2 | 3 | 4;
  locale?: Locale;
}) {
  const t = getTranslator(locale);
  const { project, description } = item;
  const Heading = `h${headingLevel}` as const;
  const href = localizedPath(`/work/${project.slug}`, locale);
  return (
    <article
      className={`projectCard${wide ? " projectCardWide" : ""}${compact ? " projectCardCompact" : ""}`}
      aria-labelledby={`project-${project.slug}`}
      data-reveal
    >
      <div className="projectCardVisual">
        <ProjectVisual project={project} locale={locale} />
      </div>
      <div className="projectCardBody">
        {project.kind === "product" && (
          <span className="projectBadge">{t("Darasoft product")}</span>
        )}
        <div className="projectCardTitleRow">
          <Heading id={`project-${project.slug}`}>
            <Link className="projectCardLink" href={href}>
              {t(project.name)}
            </Link>
          </Heading>
          <span className="projectCardArrow" aria-hidden="true">
            {"→"}
          </span>
        </div>
        <p className="projectCardType">{t(project.type)}</p>
        {!compact && (
          <>
            <p className="projectCardText">{t(description)}</p>
            <ul className="projectCardTags" aria-label={t("Capabilities")}>
              {project.capabilities.map((capability) => (
                <li key={capability}>{t(capability)}</li>
              ))}
            </ul>
          </>
        )}
      </div>
    </article>
  );
}
