import { services, type Service } from "@/lib/home";
import Link from "next/link";

export function Services() {
  return (
    <section className="services" id="services">
      <div className="shell">
        <div className="servicesHead">
          <div data-reveal="">
            <p className="eyebrow">Capabilities</p>
            <h2 className="sectionTitle">
              Everything needed to take a digital product from idea to
              production.
            </h2>
          </div>
          <p className="bodyMd" data-reveal="right">
            We can join for one discipline or own the whole delivery. The
            structure stays flexible; the standards do not.
          </p>
        </div>
        <div className="serviceIndex">
          {services.map((service) => (
            <ServiceRow key={service.number} {...service} />
          ))}
        </div>
        <div className="servicesFooter">
          <p>Need several disciplines at once? That is usually how we work.</p>
          <Link href="/contact">Tell us what you need ↗</Link>
        </div>
      </div>
    </section>
  );
}

function ServiceRow({ number, title, description }: Service) {
  return (
    <article className="serviceItem">
      <span className="serviceNo">{number}</span>
      <h3>{title}</h3>
      <p>{description}</p>
      <span className="serviceArrow" aria-hidden="true">
        ↗
      </span>
    </article>
  );
}
