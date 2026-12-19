import { getTranslator } from "@/lib/translations";
import { type Locale, localizedPath } from "@/lib/i18n";
import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/lib/projects";
import "./client-marquee.css";

type Logo = NonNullable<Project["logo"]>;

/** Size and colour treatment, from the shape and colours of the logo. */
function logoClass(logo: Logo) {
  const ratio = logo.width / logo.height;
  const classes = [
    ratio < 1.6 && "marqueeLogoSquare",
    ratio > 4.5 && "marqueeLogoWide",
    logo.light && "marqueeLogoSolid",
  ].filter(Boolean);
  return classes.length ? classes.join(" ") : undefined;
}

function Row({
  items,
  reverse = false,
  label,
  locale,
}: {
  items: readonly Project[];
  reverse?: boolean;
  label: string;
  locale: Locale;
}) {
  const t = getTranslator(locale);
  // The list is drawn twice so the band can loop without a gap. The copy is
  // hidden from screen readers and keyboard focus.
  const copy = (hidden: boolean) => (
    <ul className="marqueeList" aria-hidden={hidden || undefined}>
      {items.map((project) => (
        <li key={project.slug}>
          <Link
            href={localizedPath(`/work/${project.slug}`, locale)}
            tabIndex={hidden ? -1 : undefined}
            aria-label={t(project.name)}
            title={t(project.name)}
          >
            {project.logo ? (
              <Image
                src={project.logo.src}
                width={project.logo.width}
                height={project.logo.height}
                alt=""
                className={logoClass(project.logo)}
                unoptimized
              />
            ) : (
              <span className="marqueeWordmark">{t(project.name)}</span>
            )}
          </Link>
        </li>
      ))}
    </ul>
  );
  return (
    <div
      className={`marqueeRow${reverse ? " marqueeRowReverse" : ""}`}
      role="group"
      aria-label={label}
    >
      <div className="marqueeTrack">
        {copy(false)}
        {copy(true)}
      </div>
    </div>
  );
}

/** Two bands of client logos that scroll in opposite directions. */
export function ClientMarquee({
  built,
  designed,
  locale = "en",
}: {
  built: readonly Project[];
  designed: readonly Project[];
  locale?: Locale;
}) {
  const t = getTranslator(locale);
  return (
    <div className="clientMarquee">
      <Row items={built} label={t("Websites we built")} locale={locale} />
      <Row
        items={designed}
        reverse
        label={t("Design projects")}
        locale={locale}
      />
    </div>
  );
}
