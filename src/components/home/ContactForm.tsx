"use client";

import { useState, type FormEvent } from "react";

export function ContactForm() {
  const [draft, setDraft] = useState<string | null>(null);

  function prepareEmail(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const body = [
      `Name: ${data.get("name")}`,
      `Email: ${data.get("email")}`,
      `Company: ${data.get("company") || "—"}`,
      `Project: ${data.get("project")}`,
      "",
      String(data.get("message")),
    ].join("\n");
    setDraft(
      `mailto:contact@dara-soft.com?subject=${encodeURIComponent("Project inquiry — " + data.get("project"))}&body=${encodeURIComponent(body)}`,
    );
  }

  return (
    <form
      id="projectForm"
      onSubmit={prepareEmail}
      onChange={() => setDraft(null)}
    >
      <div className="formGrid">
        <div className="field">
          <label htmlFor="name">Name</label>
          <input
            id="name"
            name="name"
            autoComplete="name"
            placeholder="Your name"
            maxLength={120}
            required
          />
        </div>
        <div className="field">
          <label htmlFor="email">Work email</label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            placeholder="name@company.com"
            maxLength={254}
            required
          />
        </div>
        <div className="field">
          <label htmlFor="company">Company</label>
          <input
            id="company"
            name="company"
            autoComplete="organization"
            placeholder="Company name"
            maxLength={200}
          />
        </div>
        <div className="field">
          <label htmlFor="project">What do you need?</label>
          <select id="project" name="project" defaultValue="Custom software">
            {[
              "Custom software",
              "Web platform",
              "Mobile app",
              "UI / UX design",
              "AI & automation",
              "QA & testing",
              "DevOps & cloud",
              "Consulting",
              "Maintenance & support",
              "Something else",
            ].map((option) => (
              <option key={option}>{option}</option>
            ))}
          </select>
        </div>
        <div className="field full">
          <label htmlFor="message">Tell us about the problem</label>
          <textarea
            id="message"
            name="message"
            placeholder="A few lines are enough to start."
            maxLength={3000}
            required
          />
        </div>
      </div>
      <div className="formBottom">
        <button className="cta" type="submit">
          Send project details <span aria-hidden="true">↗</span>
        </button>
        <p className="status" id="formStatus" role="status">
          {draft
            ? "Your email draft is ready. Open it below, then send it from your email app."
            : "This form prepares an email for you to review and send."}
        </p>
        {draft ? (
          <a className="textLink" href={draft}>
            Open email draft ↗
          </a>
        ) : null}
        <noscript>
          <p className="bodyMd">
            Email your project details to{" "}
            <a href="mailto:contact@dara-soft.com">contact@dara-soft.com</a>.
          </p>
        </noscript>
      </div>
    </form>
  );
}
