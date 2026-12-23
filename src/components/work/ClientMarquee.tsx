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

/** A company we work with, not a client: links to its own site. */
export type Partner = {
  name: string;
  href: string;
  logo: { src: string; width: number; height: number };
};

function Row({
  items,
  partners = [],
  reverse = false,
  label,
  locale,
}: {
  items: readonly Project[];
  partners?: readonly Partner[];
  reverse?: boolean;
  label: string;
  locale: Locale;
}) {
  const t = getTranslator(locale);
  // The list is drawn four times and the band moves by one list (see
  // clientMarquee in the CSS), so it loops without a gap even on very wide
  // screens. The copies are hidden from screen readers and keyboard focus.
  const copy = (hidden: boolean) => (
    <ul className="marqueeList" aria-hidden={hidden || undefined}>
      {partners.map((partner) => (
        <li key={partner.href}>
          <a
            className="marqueePartner"
            href={partner.href}
            target="_blank"
            rel="noopener"
            tabIndex={hidden ? -1 : undefined}
            aria-label={t(partner.name)}
            title={t(partner.name)}
          >
            <Image
              src={partner.logo.src}
              width={partner.logo.width}
              height={partner.logo.height}
              alt=""
              unoptimized
            />
          </a>
        </li>
      ))}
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
        {copy(true)}
        {copy(true)}
      </div>
    </div>
  );
}

/** Two bands of client logos that scroll in opposite directions. */
export function ClientMarquee({
  built,
  designed,
  partners,
  locale = "en",
}: {
  built: readonly Project[];
  designed: readonly Project[];
  /** Shown first in the top band. */
  partners?: readonly Partner[];
  locale?: Locale;
}) {
  const t = getTranslator(locale);
  return (
    <div className="clientMarquee">
      <Row
        items={built}
        partners={partners}
        label={t("Websites we built")}
        locale={locale}
      />
      <Row
        items={designed}
        reverse
        label={t("Design projects")}
        locale={locale}
      />
    </div>
  );
}
