import { getTranslator } from "@/lib/translations";
import { type Locale, localizedPath } from "@/lib/i18n";
import { services, type Service } from "@/lib/home";
import Link from "next/link";
export function Services({
  locale = "en",
}: {
  locale?: Locale;
} = {}) {
  const t = getTranslator(locale);
  return (
    <section className="services" id="services">
      <div className="shell">
        <div className="servicesHead">
          <div data-reveal="">
            <p className="eyebrow">{t("Capabilities")}</p>
            <h2 className="sectionTitle">
              {t(
                "Everything needed to take a digital product from idea to production.",
              )}
            </h2>
          </div>
          <p className="bodyMd" data-reveal="right">
            {t(
              "We can join for one discipline or own the whole delivery. The structure stays flexible; the standards do not.",
            )}
          </p>
        </div>
        <div className="serviceIndex">
          {services.map((service) => (
            <ServiceRow key={service.number} {...service} locale={locale} />
          ))}
        </div>
        <div className="servicesFooter">
          <p>
            {t(
              "Need several disciplines at once? That is usually how we work.",
            )}
          </p>
          <Link href={localizedPath("/contact", locale)}>
            {t("Tell us what you need \u2197")}
          </Link>
        </div>
      </div>
    </section>
  );
}
function ServiceRow({
  number,
  title,
  description,
  locale = "en",
}: Service & {
  locale?: Locale;
}) {
  const t = getTranslator(locale);
  return (
    <article className="serviceItem">
      <span className="serviceNo">{number}</span>
      <h3>{t(title)}</h3>
      <p>{t(description)}</p>
      <span className="serviceArrow" aria-hidden="true">
        {"\u2197"}
      </span>
    </article>
  );
}
