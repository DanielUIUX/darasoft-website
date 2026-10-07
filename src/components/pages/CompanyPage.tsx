import type { ReactNode } from "react";
import Link from "next/link";
import { SiteHeader } from "@/components/home/SiteHeader";
import { SiteFooter } from "@/components/home/SiteFooter";
import { HomepageMotion } from "@/components/home/HomepageMotion";
import { DesktopScroll } from "@/components/home/DesktopScroll";
import "@/components/home/homepage-refinement.css";
import "./company-pages.css";

export function CompanyPage({
  children,
  route,
}: {
  children: ReactNode;
  route: string;
}) {
  return (
    <>
      <a className="skipLink" href="#main">
        Skip to content
      </a>
      <div className="scrollProgress" id="scrollProgress" aria-hidden="true" />
      <div className="topSignal" aria-hidden="true" />
      <SiteHeader contactHref="/#contact" />
      <main id="main" tabIndex={-1} className="companyPage">
        {children}
      </main>
      <SiteFooter contactHref="/#contact" />
      <HomepageMotion key={route} />
      <DesktopScroll />
    </>
  );
}

export function ProjectLink({
  children = "Start a project",
}: {
  children?: ReactNode;
}) {
  return (
    <Link className="companyAction" href="/#contact">
      {children} <span aria-hidden="true">↗</span>
    </Link>
  );
}

export function PageClosing({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <section className="shell companyClosing" data-reveal>
      <p className="eyebrow">A useful next step</p>
      <h2>{title}</h2>
      <div>
        <p>{children}</p>
        <ProjectLink />
      </div>
    </section>
  );
}

export function InterfaceFlow({
  label,
  steps,
}: {
  label: string;
  steps: readonly string[];
}) {
  return (
    <div
      className="companyInterface"
      role="img"
      aria-label={`${label}: ${steps.join(" to ")}`}
    >
      <div className="interfaceBar" aria-hidden="true">
        <span>{label}</span>
        <span>↗</span>
      </div>
      <ol aria-hidden="true">
        {steps.map((step, index) => (
          <li key={step}>
            <span className="interfaceIndex">0{index + 1}</span>
            <strong>{step}</strong>
            <span>→</span>
          </li>
        ))}
      </ol>
      <div className="interfaceBaseline" aria-hidden="true" />
    </div>
  );
}
