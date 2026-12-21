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
import { ProjectFilter } from "./ProjectFilter";

function Group({
  title,
  text,
  items,
  level,
  wide = false,
  compact = false,
  locale,
}: {
  title: string;
  text: string;
  items: WorkGridItem[];
  level: 2 | 3;
  wide?: boolean;
  /** Smaller cards, four to a row on desktop. */
  compact?: boolean;
  locale: Locale;
}) {
  const t = getTranslator(locale);
  const Heading = `h${level}` as const;
  const gridClass = wide
    ? " projectGridSingle"
    : compact
      ? " projectGridCompact"
      : "";
  return (
    <div className="projectGroup">
      <div className="projectGroupHead" data-reveal>
        <Heading>{t(title)}</Heading>
        <p>{t(text)}</p>
      </div>
      <div className={`workGrid projectGrid${gridClass}`}>
        {items.map((item) => (
          <ProjectFeature
            key={item.project.slug}
            item={item}
            headingLevel={(level + 1) as 3 | 4}
            wide={wide}
            compact={compact}
            locale={locale}
          />
        ))}
      </div>
    </div>
  );
}

/**
 * The Work page shows everything, with filters: Darasoft's own products first,
 * then client work. The homepage shows the `featured` client projects only,
 * because its opening scene already presents Darasoft Transport.
 */
export function ProjectGroups({
  level = 2,
  selection = false,
  locale = "en",
}: {
  /** Heading level of the group titles, or of the homepage cards. */
  level?: 2 | 3;
  /** Homepage: featured projects only, with a link to the Work page. */
  selection?: boolean;
  locale?: Locale;
}) {
  const t = getTranslator(locale);
  const products = (
    <Group
      title="Our products"
      text="Built and sold by Darasoft."
      items={productItems}
      level={level}
      wide
      locale={locale}
    />
  );
  if (selection)
    return (
      <>
        <div className="workGrid projectGrid projectGridCompact">
          {featuredItems.map((item) => (
            <ProjectFeature
              key={item.project.slug}
              item={item}
              headingLevel={level}
              compact
              locale={locale}
            />
          ))}
        </div>
        <div className="projectGroupMore" data-reveal>
          <Link href={localizedPath("/work", locale)}>
            {t("See all projects")}
            <span aria-hidden="true">{"→"}</span>
          </Link>
        </div>
      </>
    );
  return (
    <ProjectFilter
      label="Filter projects"
      panels={[
        {
          id: "products",
          label: "Products",
          count: productItems.length,
          content: products,
        },
        {
          id: "built",
          label: "Websites and stores",
          count: clientItems.length,
          content: (
            <Group
              title="Websites we built"
              text="Websites and online stores we designed and built for clients."
              items={clientItems}
              level={level}
              compact
              locale={locale}
            />
          ),
        },
        {
          id: "design",
          label: "UI/UX design",
          count: designItems.length,
          content: (
            <Group
              title="Design projects"
              text="Websites and online stores we designed for clients."
              items={designItems}
              level={level}
              compact
              locale={locale}
            />
          ),
        },
      ]}
    />
  );
}
