import { getTranslator } from "@/lib/translations";
import { type Locale, localizedPath } from "@/lib/i18n";
import { ContactForm } from "./ContactForm";
export function Contact({
  standalone = false,
  locale = "en",
}: {
  standalone?: boolean;
} & {
  locale?: Locale;
}) {
  const t = getTranslator(locale);
  const Heading = standalone ? "h1" : "h2";
  return (
    <section
      className={`contact${standalone ? " contactPage" : ""}`}
      id="contact"
    >
      <div className="shell contactGrid">
        <div className="contactIntro" data-reveal="left">
          <p className="eyebrow">{t("Start a conversation")}</p>
          <Heading>{t("Tell us what needs to work better.")}</Heading>
          <p className="bodyLg">
            {t(
              "A new product, an internal platform, an app or an existing system that has outgrown its current setup \u2014 start with the problem. We\u2019ll take it from there.",
            )}
          </p>
          <div className="direct">
            <a href={localizedPath("mailto:contact@dara-soft.com", locale)}>
              {t("contact@dara-soft.com")}
            </a>
            <span>{t("Romania \u00B7 Europe \u00B7 Remote")}</span>
          </div>
        </div>
        <ContactForm />
      </div>
    </section>
  );
}
