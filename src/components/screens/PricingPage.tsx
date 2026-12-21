import Link from "next/link";
import { CompanyPage, PageClosing } from "@/components/pages/CompanyPage";
import { Questions } from "@/components/pages/Questions";
import { StructuredData } from "@/components/pages/StructuredData";
import { localizedPath, type Locale } from "@/lib/i18n";
import {
  priceLabel,
  pricedOffers,
  pricingText,
  quotedOffers,
} from "@/lib/pricing";
import {
  breadcrumbData,
  priceData,
  questionsData,
} from "@/lib/structured-data";
import { getTranslator } from "@/lib/translations";
import "@/components/pages/pricing.css";

export default function PricingPage({
  locale = "en",
}: {
  locale?: Locale;
} = {}) {
  const t = getTranslator(locale);
  const text = pricingText[locale];
  return (
    <CompanyPage route="pricing" locale={locale}>
      <StructuredData
        items={[
          ...pricedOffers.map((offer) => priceData(offer, locale)),
          questionsData(text.questions, locale),
          breadcrumbData(
            [
              { name: "Darasoft", path: "/" },
              { name: t("Pricing"), path: "/pricing" },
            ],
            locale,
          ),
        ]}
      />
      <section className="shell companyHero pricingHero">
        <h1 data-reveal>{text.title}</h1>
        <div className="companyHeroBottom" data-reveal>
          <p>{text.lead}</p>
          <p className="pricingVat">{text.vat}</p>
        </div>
        <div className="priceCards">
          {pricedOffers.map((offer) => {
            const item = offer.text[locale];
            const price = priceLabel(offer, locale);
            return (
              <article className="priceCard" key={offer.service} data-reveal>
                <h2>{item.name}</h2>
                <p className="priceSummary">{item.summary}</p>
                <p className="priceAmount">
                  {price.before ? <span>{price.before} </span> : null}
                  <strong>{price.amount}</strong>
                  {price.after ? <span> {price.after}</span> : null}
                  {item.note ? <small>{item.note}</small> : null}
                </p>
                <h3>{text.includes}</h3>
                <ul>
                  {item.includes.map((line) => (
                    <li key={line}>{line}</li>
                  ))}
                </ul>
                <p className="priceFor">
                  <span>{text.for}</span> {item.for}
                </p>
                <Link
                  className="priceAction"
                  href={localizedPath(
                    `/contact?service=${offer.service}`,
                    locale,
                  )}
                  aria-label={`${text.action}: ${item.name}`}
                >
                  {text.action} <span aria-hidden="true">{"→"}</span>
                </Link>
              </article>
            );
          })}
        </div>
      </section>

      <section className="companyTint">
        <div className="shell companySection quotedLayout">
          <div data-reveal>
            <h2>{text.quotedTitle}</h2>
            <p>{text.quotedLead}</p>
          </div>
          <ul className="quotedList" data-reveal>
            {quotedOffers.map((offer) => {
              const item = offer.text[locale];
              return (
                <li key={item.name}>
                  <div>
                    <h3>{item.name}</h3>
                    <p>{item.text}</p>
                  </div>
                  <Link
                    href={localizedPath(offer.path ?? "/contact", locale)}
                    aria-label={`${offer.path ? text.details : text.ask}: ${item.name}`}
                  >
                    {offer.path ? text.details : text.ask}
                    <span aria-hidden="true">{" →"}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <Questions questions={text.questions} locale={locale} />

      <PageClosing
        title={t("Need a whole team, or one missing skill?")}
        locale={locale}
      >
        {t(
          "Tell us where you are today, what needs to change and what your team already has in place.",
        )}
      </PageClosing>
    </CompanyPage>
  );
}
