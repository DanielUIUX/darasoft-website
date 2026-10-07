import type { Metadata } from "next";
import { CompanyPage, PageClosing } from "@/components/pages/CompanyPage";
import { ProjectFeature } from "@/components/work/ProjectFeature";
import { workGrid } from "@/lib/work-grid";
import "@/components/work/work.css";
import "@/components/work/work-grid.css";

const description =
  "Explore DaraSoft’s software and product portfolio: fleet operations, custom eCommerce and web media experiences.";
export const metadata: Metadata = {
  title: "Selected Work — DaraSoft",
  description,
  ...(process.env.NEXT_PUBLIC_SITE_URL
    ? { alternates: { canonical: "/work" } }
    : {}),
  openGraph: {
    title: "Selected Work — DaraSoft",
    description,
    type: "website",
    siteName: "DaraSoft",
    locale: "en_GB",
  },
};
export default function WorkPage() {
  return (
    <CompanyPage route="work">
      <div className="portfolioPage">
        <section className="shell companyHero workHero">
          <p className="eyebrow" data-reveal>
            Selected work / Software in context
          </p>
          <h1 data-reveal>
            Products with
            <br />
            <em>a job to do.</em>
          </h1>
          <div className="companyHeroBottom" data-reveal>
            <p>
              Platforms for operational work. Commerce built around products.
              Web experiences for media. Different contexts, considered
              individually.
            </p>
            <a className="companyAction" href="#selected-projects">
              Explore selected work <span aria-hidden="true">↓</span>
            </a>
          </div>
        </section>
        <section
          className="shell portfolioSelection workGrid"
          id="selected-projects"
          aria-label="Selected projects"
        >
          {workGrid.map((item) => (
            <ProjectFeature key={item.project.slug} item={item} />
          ))}
        </section>
        <PageClosing title="What does your product need to do?">
          Bring the business context. We’ll help shape the product, the
          interface and the engineering behind it.
        </PageClosing>
      </div>
    </CompanyPage>
  );
}
