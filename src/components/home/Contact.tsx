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
          <p className="eyebrow">{t("Write to us")}</p>
          <Heading>{t("Tell us what you’re working on.")}</Heading>
          <p className="bodyLg">
            {t(
              "A new app, an internal tool or a system your team has outgrown. A few lines are enough; we’ll reply with questions or a suggestion for a first call.",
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
