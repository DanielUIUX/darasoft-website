import { DesktopScroll } from "@/components/home/DesktopScroll";
import "@/components/home/homepage-refinement.css";
import { SiteHeader } from "@/components/home/SiteHeader";
import { SiteFooter } from "@/components/home/SiteFooter";
import { HomepageMotion } from "@/components/home/HomepageMotion";
import { CapabilityRibbon, DeliveryRail } from "@/components/home/Ticker";
import { Hero } from "@/components/home/Hero";
import { Positioning } from "@/components/home/Positioning";
import { Services } from "@/components/home/Services";
import { SelectedWork } from "@/components/home/SelectedWork";
import { Partnership } from "@/components/home/Partnership";
import { Process } from "@/components/home/Process";
import { About } from "@/components/home/About";
import { Contact } from "@/components/home/Contact";
export default function HomePage() {
  return (
    <>
      <a className="skipLink" href="#main">
        Skip to content
      </a>
      <div className="scrollProgress" id="scrollProgress" aria-hidden="true" />
      <div className="topSignal" aria-hidden="true" />
      <SiteHeader />
      <main id="main" tabIndex={-1}>
        <Hero />
        <CapabilityRibbon />
        <Positioning />
        <Services />
        <DeliveryRail />
        <SelectedWork />
        <Partnership />
        <Process />
        <About />
        <Contact />
      </main>
      <SiteFooter />
      <HomepageMotion />
      <DesktopScroll />
    </>
  );
}
