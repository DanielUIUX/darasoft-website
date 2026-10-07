import { ContactForm } from "./ContactForm";

export function Contact({ standalone = false }: { standalone?: boolean }) {
  const Heading = standalone ? "h1" : "h2";
  return (
    <section
      className={`contact${standalone ? " contactPage" : ""}`}
      id="contact"
    >
      <div className="shell contactGrid">
        <div className="contactIntro" data-reveal="left">
          <p className="eyebrow">Start a conversation</p>
          <Heading>Tell us what needs to work better.</Heading>
          <p className="bodyLg">
            A new product, an internal platform, an app or an existing system
            that has outgrown its current setup — start with the problem. We’ll
            take it from there.
          </p>
          <div className="direct">
            <a href="mailto:contact@dara-soft.com">contact@dara-soft.com</a>
            <span>Romania · Europe · Remote</span>
          </div>
        </div>
        <ContactForm />
      </div>
    </section>
  );
}
