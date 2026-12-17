import { getTranslator } from "@/lib/translations";
import { type Locale, localizedPath } from "@/lib/i18n";
import Link from "next/link";
import {
  clientItems,
  designItems,
  featuredItems,
  productItems,
  type WorkGridItem,
} from "@/lib/work-grid";
import { ProjectFeature } from "./ProjectFeature";

function Group({
  title,
  text,
  items,
  level,
  wide = false,
  locale,
}: {
  title: string;
  text: string;
  items: WorkGridItem[];
  level: 2 | 3;
  wide?: boolean;
  locale: Locale;
}) {
  const t = getTranslator(locale);
  const Heading = `h${level}` as const;
  return (
    <div className="projectGroup">
      <div className="projectGroupHead" data-reveal>
        <Heading>{t(title)}</Heading>
        <p>{t(text)}</p>
      </div>
      <div
        className={`workGrid projectGrid${wide ? " projectGridSingle" : ""}`}
      >
        {items.map((item) => (
          <ProjectFeature
            key={item.project.slug}
            item={item}
            headingLevel={(level + 1) as 3 | 4}
            wide={wide}
            locale={locale}
          />
        ))}
      </div>
    </div>
  );
}

/**
 * Darasoft's own products first, then client work. The homepage shows a
 * selection (projects marked `featured`); the Work page shows everything.
 */
export function ProjectGroups({
  level = 2,
  selection = false,
  locale = "en",
}: {
  /** Heading level of the group titles; cards sit one level below. */
  level?: 2 | 3;
  /** Homepage: featured projects only, with a link to the Work page. */
  selection?: boolean;
  locale?: Locale;
}) {
  const t = getTranslator(locale);
  return (
    <>
      <Group
        title="Our products"
        text="Built and sold by Darasoft."
        items={productItems}
        level={level}
        wide
        locale={locale}
      />
      {selection ? (
        <>
          <Group
            title="Client projects"
            text="A few of the websites, stores and designs we made for clients."
            items={featuredItems}
            level={level}
            locale={locale}
          />
          <div className="projectGroupMore" data-reveal>
            <Link href={localizedPath("/work", locale)}>
              {t("See all projects")}
              <span aria-hidden="true">{"→"}</span>
            </Link>
          </div>
        </>
      ) : (
        <>
          <Group
            title="Websites we built"
            text="Websites and online stores we designed and built for clients."
            items={clientItems}
            level={level}
            locale={locale}
          />
          <Group
            title="Design projects"
            text="Websites and online stores we designed for clients."
            items={designItems}
            level={level}
            locale={locale}
          />
        </>
      )}
    </>
  );
}
