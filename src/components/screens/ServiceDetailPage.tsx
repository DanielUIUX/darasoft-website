import Link from "next/link";
import { CompanyPage, PageClosing } from "@/components/pages/CompanyPage";
import { Questions } from "@/components/pages/Questions";
import { StructuredData } from "@/components/pages/StructuredData";
import { ProjectFeature } from "@/components/work/ProjectFeature";
import { localizedPath, type Locale } from "@/lib/i18n";
import { servicePages, type ServicePage } from "@/lib/service-pages";
import {
  breadcrumbData,
  questionsData,
  serviceData,
} from "@/lib/structured-data";
import { getTranslator } from "@/lib/translations";
import { workGrid } from "@/lib/work-grid";
import "@/components/pages/service-pages.css";

/** One service in detail: when it fits, what it includes, real projects. */
export default function ServiceDetailPage({
  service,
  locale = "en",
}: {
  service: ServicePage;
  locale?: Locale;
}) {
  const t = getTranslator(locale);
  const text = service.text[locale];
  const path = `/services/${service.slug}`;
  const examples = service.examples.map((slug) =>
    workGrid.find((item) => item.project.slug === slug)!,
  );
  return (
    <CompanyPage route={service.slug} locale={locale}>
      <StructuredData
        items={[
          serviceData(
            { name: text.name, description: text.metaDescription, path },
            locale,
          ),
          questionsData(text.questions, locale),
          breadcrumbData(
            [
              { name: "Darasoft", path: "/" },
              { name: t("Services"), path: "/services" },
              { name: text.name, path },
            ],
            locale,
          ),
        ]}
      />
      <section className="shell companyHero serviceHero">
        <Link
          className="serviceBack"
          href={localizedPath("/services", locale)}
          data-reveal
        >
          {t("← All services")}
        </Link>
        <h1 data-reveal>{text.title}</h1>
        <div className="companyHeroBottom" data-reveal>
          <p>{text.lead}</p>
          <Link
            className="companyAction"
            href={localizedPath(`/contact?service=${service.id}`, locale)}
          >
            {t("Tell us what you’re building")}{" "}
            <span aria-hidden="true">{"→"}</span>
          </Link>
        </div>
      </section>

      <section className="companyTint">
        <div className="shell companySection serviceFit">
          <h2 data-reveal>{text.fitTitle}</h2>
          <ul data-reveal>
            {text.fit.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="shell companySection" aria-labelledby="offer-title">
        <h2 id="offer-title" data-reveal>
          {text.offerTitle}
        </h2>
        <div className="serviceOffer">
          {text.offer.map((item) => (
            <article key={item.title} data-reveal>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="companyTint">
        <div className="shell companySection">
          <h2 data-reveal>{text.examplesTitle}</h2>
          <div
            className={`workGrid serviceExamples${examples.length === 1 ? " serviceExamplesSingle" : ""}`}
          >
            {examples.map((item) => (
              <ProjectFeature
                key={item.project.slug}
                item={item}
                headingLevel={3}
                wide={examples.length === 1}
                locale={locale}
              />
            ))}
          </div>
        </div>
      </section>

      <Questions questions={text.questions} locale={locale} />

      <nav className="shell serviceOthers" aria-label={t("Our services")}>
        <p>{t("Other services")}</p>
        <ul>
          {servicePages
            .filter((other) => other.slug !== service.slug)
            .map((other) => (
              <li key={other.slug}>
                <Link href={localizedPath(`/services/${other.slug}`, locale)}>
                  {other.text[locale].name}
                </Link>
              </li>
            ))}
        </ul>
      </nav>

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
