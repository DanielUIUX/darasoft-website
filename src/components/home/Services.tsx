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
            <p className="eyebrow">{t("What we do")}</p>
            <h2 className="sectionTitle">
              {t(
                "Design, development, testing and hosting, handled by the same team.",
              )}
            </h2>
          </div>
          <p className="bodyMd" data-reveal="right">
            {t(
              "You can hire us for one piece, for example only the mobile app, or for the whole project.",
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
              "Not sure which of these you need? Describe the problem and we’ll tell you.",
            )}
          </p>
          <Link href={localizedPath("/contact", locale)}>
            {t("Write to us →")}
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
