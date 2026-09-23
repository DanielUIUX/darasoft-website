import { ContactForm } from "./ContactForm";

export function Contact() {
  return (
    <section className="contact" id="contact">
      <div className="shell contactGrid">
        <div className="contactIntro" data-reveal="left">
          <p className="eyebrow">Start a conversation</p>
          <h2>Tell us what needs to work better.</h2>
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
        <div className="formShell" data-reveal="right">
          <ContactForm />
        </div>
      </div>
    </section>
  );
}
