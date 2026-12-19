import { getTranslator } from "@/lib/translations";
import { type Locale, localizedPath } from "@/lib/i18n";
import { ContactForm } from "./ContactForm";
import { SocialLinks } from "@/components/social/SocialLinks";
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
        <div className="contactAside" data-reveal="left">
          <SocialLinks
            label={t("Darasoft on social media")}
            className="contactSocial"
          />
          {standalone && (
            <div className="contactNext">
              <h2>{t("What happens next")}</h2>
              <ol>
                <li>
                  {t(
                    "We reply by email, usually with a few questions about your project.",
                  )}
                </li>
                <li>
                  {t(
                    "We set up a call, by video or in person, to understand the problem.",
                  )}
                </li>
                <li>
                  {t(
                    "You get a proposal with the scope, the stages and the cost.",
                  )}
                </li>
              </ol>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
