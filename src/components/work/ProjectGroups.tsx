import { getTranslator } from "@/lib/translations";
import { type Locale } from "@/lib/i18n";
import { clientItems, productItems } from "@/lib/work-grid";
import { ProjectFeature } from "./ProjectFeature";

/** Darasoft's own products first, then the work done for clients. */
export function ProjectGroups({
  level = 2,
  locale = "en",
}: {
  /** Heading level of the group titles; cards sit one level below. */
  level?: 2 | 3;
  locale?: Locale;
}) {
  const t = getTranslator(locale);
  const Group = `h${level}` as const;
  const cardLevel = (level + 1) as 3 | 4;
  return (
    <>
      <div className="projectGroup">
        <div className="projectGroupHead" data-reveal>
          <Group>{t("Our products")}</Group>
          <p>{t("Built and sold by Darasoft.")}</p>
        </div>
        <div className="workGrid projectGrid projectGridSingle">
          {productItems.map((item) => (
            <ProjectFeature
              key={item.project.slug}
              item={item}
              headingLevel={cardLevel}
              wide
              locale={locale}
            />
          ))}
        </div>
      </div>
      <div className="projectGroup">
        <div className="projectGroupHead" data-reveal>
          <Group>{t("Client projects")}</Group>
          <p>
            {t("Websites and online stores we designed, built and look after.")}
          </p>
        </div>
        <div className="workGrid projectGrid">
          {clientItems.map((item) => (
            <ProjectFeature
              key={item.project.slug}
              item={item}
              headingLevel={cardLevel}
              locale={locale}
            />
          ))}
        </div>
      </div>
    </>
  );
}
