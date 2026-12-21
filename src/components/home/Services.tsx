import { getTranslator } from "@/lib/translations";
import { type Locale, localizedPath } from "@/lib/i18n";
import { directions, type Direction } from "@/lib/home";
import { servicePath } from "@/lib/service-pages";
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
              "Design, testing, hosting and support come with each of them. You can also hire us for just one piece.",
            )}
          </p>
        </div>
        <div className="serviceIndex">
          {directions.map((direction) => (
            <ServiceRow key={direction.title} {...direction} locale={locale} />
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
  service,
  title,
  description,
  locale = "en",
}: Direction & {
  locale?: Locale;
}) {
  const t = getTranslator(locale);
  return (
    <article className="serviceItem">
      <h3>
        <Link href={localizedPath(servicePath(service), locale)}>
          {t(title)}
        </Link>
      </h3>
      <p>{t(description)}</p>
    </article>
  );
}
