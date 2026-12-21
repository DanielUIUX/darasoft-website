import Link from "next/link";
import { CompanyPage } from "@/components/pages/CompanyPage";
import { type Locale, localizedPath } from "@/lib/i18n";
import { legal, updated, type LegalSlug } from "@/lib/legal";
import { getTranslator } from "@/lib/translations";
import "@/components/pages/legal.css";

/** Turns [label](href) into links; everything else stays text. */
function rich(text: string, locale: Locale) {
  return text.split(/(\[[^\]]+\]\([^)]+\))/).map((part, index) => {
    const link = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (!link) return part;
    const [, label, href] = link;
    if (href.startsWith("/"))
      return (
        <Link key={index} href={localizedPath(href, locale)}>
          {label}
        </Link>
      );
    const external = href.startsWith("http");
    return (
      <a
        key={index}
        href={href}
        {...(external && { target: "_blank", rel: "noopener" })}
      >
        {label}
      </a>
    );
  });
}

export function LegalPage({
  slug,
  locale = "en",
}: {
  slug: LegalSlug;
  locale?: Locale;
}) {
  const t = getTranslator(locale);
  const document = legal[slug][locale];
  return (
    <CompanyPage route={slug} locale={locale}>
      <article className="shell legalPage">
        <header className="legalHead">
          <h1>{document.title}</h1>
          <p className="legalIntro">{document.intro}</p>
          <p className="legalDate">
            {t("Last updated:")} {updated[locale]}
          </p>
        </header>
        <div className="legalBody">
          <nav className="legalNav" aria-label={t("On this page")}>
            <ol>
              {document.sections.map(({ title }, index) => (
                <li key={title}>
                  <a href={`#section-${index + 1}`}>{title}</a>
                </li>
              ))}
            </ol>
          </nav>
          <div className="legalText">
            {document.sections.map(({ title, blocks }, index) => (
              <section key={title} id={`section-${index + 1}`}>
                <h2>{title}</h2>
                {blocks.map((block, position) =>
                  typeof block === "string" ? (
                    <p key={position}>{rich(block, locale)}</p>
                  ) : (
                    <ul key={position}>
                      {block.map((item) => (
                        <li key={item}>{rich(item, locale)}</li>
                      ))}
                    </ul>
                  ),
                )}
              </section>
            ))}
          </div>
        </div>
      </article>
    </CompanyPage>
  );
}

type Props = { locale?: Locale };
export const PrivacyPage = ({ locale }: Props) => (
  <LegalPage slug="privacy" locale={locale} />
);
export const CookiesPage = ({ locale }: Props) => (
  <LegalPage slug="cookies" locale={locale} />
);
export const TermsPage = ({ locale }: Props) => (
  <LegalPage slug="terms" locale={locale} />
);
