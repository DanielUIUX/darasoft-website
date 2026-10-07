import { MotionControl } from "./MotionControl";
import { Ticker } from "./Ticker";
import Link from "next/link";
import Image from "next/image";

export function SiteFooter({
  contactHref = "/contact",
}: {
  contactHref?: string;
}) {
  return (
    <footer className="footer">
      <div className="shell footerTop">
        <div className="footerBrand">
          <div className="footerLogoPlate">
            <Image
              className="footerLogo"
              src="/brand/darasoft-logo-on-dark.png"
              sizes="(max-width: 560px) 178px, (max-width: 860px) 190px, 205px"
              width={470}
              height={114}
              alt="DaraSoft"
            />
          </div>
          <p className="footerDescriptor">
            Software engineering · Product design · AI & automation
          </p>
          <h2 className="footerLead">
            One team from first idea to production.
          </h2>
          <Link className="cta ctaLight footerCta" href={contactHref}>
            Start a project <span>↗</span>
          </Link>
        </div>
        <div className="footerCols">
          <div className="footerCol">
            <span>Explore</span>
            <Link href="/services">Services</Link>
            <Link href="/solutions">Solutions</Link>
            <Link href="/work">Work</Link>
            <Link href="/about">About</Link>
            <Link href={contactHref}>Contact</Link>
          </div>
          <div className="footerCol">
            <span>Capabilities</span>
            <Link href="/services#web">Web Development</Link>
            <Link href="/services#mobile">Mobile Apps</Link>
            <Link href="/services#design">UI / UX</Link>
            <Link href="/services#ai">AI & Automation</Link>
            <Link href="/services#qa">QA & Cloud</Link>
          </div>
          <div className="footerCol">
            <span>Contact</span>
            <a href="mailto:contact@dara-soft.com">contact@dara-soft.com</a>
            <a href="https://check8ge.com/">Check8ge ↗</a>
            <p>Romania · Europe · Remote</p>
          </div>
        </div>
      </div>
      <div
        className="footerSignal"
        role="region"
        aria-label="DaraSoft capabilities"
        tabIndex={0}
      >
        <Ticker
          trackClass="footerSignalTrack"
          setClass="footerSignalSet"
          items={[
            <strong key="brand">DARASOFT</strong>,
            "SOFTWARE",
            "PRODUCT DESIGN",
            "ENGINEERING",
            "QA",
            "CLOUD",
            "AI",
            "AUTOMATION",
          ]}
        />
      </div>
      <div className="shell footerBottom">
        <div className="footerStatus">
          <i></i>
          <span>Software, design and technology — built together.</span>
        </div>
        <div className="footerLinks">
          <a href="#top">↑ Top</a>
          <Link href="/">EN</Link>
          <Link href="/ro">RO</Link>
          <span>DaraSoft SRL · Romania</span>
          <span>© 2026 DaraSoft</span>
          <MotionControl />
        </div>
      </div>
    </footer>
  );
}
