"use client";

import {
  useId,
  useRef,
  useState,
  useSyncExternalStore,
  type FormEvent,
} from "react";
import {
  contactError,
  enquiryAddress,
  projectTypes,
  validateEnquiry,
  type EnquiryErrors,
} from "@/lib/enquiry";
import "./contact-form.css";

const subscribe = () => () => {};
export function ContactForm() {
  const id = useId();
  const hydrated = useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );
  const sending = useRef(false);
  const [status, setStatus] = useState<
    "idle" | "submitting" | "success" | "error"
  >("idle");
  const [errors, setErrors] = useState<EnquiryErrors>({});
  const fieldId = (name: string) => `${id}-${name}`;
  const validation = (name: keyof EnquiryErrors) => ({
    "aria-invalid": errors[name] ? (true as const) : undefined,
    "aria-describedby": errors[name] ? fieldId(`${name}-error`) : undefined,
  });
  const error = (name: keyof EnquiryErrors) =>
    errors[name] ? (
      <span className="contactFieldError" id={fieldId(`${name}-error`)}>
        {errors[name]}
      </span>
    ) : null;

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sending.current) return;
    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    const result = validateEnquiry(data);
    if (!result.valid) {
      setErrors(result.errors);
      setStatus("idle");
      const first = Object.keys(result.errors)[0];
      form.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }
    sending.current = true;
    setErrors({});
    setStatus("submitting");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...result.enquiry, website: data.website }),
        signal: AbortSignal.timeout(15000),
      });
      const responseBody = await response.json();
      if (!response.ok || responseBody.success !== true)
        throw new Error("Delivery failed");
      form.reset();
      setStatus("success");
    } catch {
      setStatus("error");
    } finally {
      sending.current = false;
    }
  }

  return (
    <div className="formShell" data-reveal="right">
      <form
        onSubmit={submit}
        aria-busy={status === "submitting"}
        onChange={() => {
          if (status !== "submitting") {
            setStatus("idle");
            setErrors({});
          }
        }}
      >
        <div className="contactTrap" aria-hidden="true" inert>
          <label htmlFor={fieldId("website")}>Leave this field empty</label>
          <input
            id={fieldId("website")}
            name="website"
            autoComplete="off"
            tabIndex={-1}
          />
        </div>
        <fieldset className="contactFields" disabled={status === "submitting"}>
          <legend className="srOnly">Project enquiry</legend>
          <div className="formGrid">
            <div className="field">
              <label htmlFor={fieldId("name")}>Name</label>
              <input
                id={fieldId("name")}
                name="name"
                autoComplete="name"
                placeholder="Your name"
                maxLength={120}
                required
                {...validation("name")}
              />
              {error("name")}
            </div>
            <div className="field">
              <label htmlFor={fieldId("email")}>Work email</label>
              <input
                id={fieldId("email")}
                name="email"
                type="email"
                autoComplete="email"
                placeholder="name@company.com"
                maxLength={254}
                required
                {...validation("email")}
              />
              {error("email")}
            </div>
            <div className="field">
              <label htmlFor={fieldId("company")}>Company</label>
              <input
                id={fieldId("company")}
                name="company"
                autoComplete="organization"
                placeholder="Company name"
                maxLength={200}
                {...validation("company")}
              />
              {error("company")}
            </div>
            <div className="field">
              <label htmlFor={fieldId("projectType")}>What do you need?</label>
              <select
                id={fieldId("projectType")}
                name="projectType"
                defaultValue="Custom software"
                required
                {...validation("projectType")}
              >
                {projectTypes.map((option) => (
                  <option key={option}>{option}</option>
                ))}
              </select>
              {error("projectType")}
            </div>
            <div className="field full">
              <label htmlFor={fieldId("message")}>
                Tell us about the problem
              </label>
              <textarea
                id={fieldId("message")}
                name="message"
                placeholder="A few lines are enough to start."
                minLength={10}
                maxLength={3000}
                required
                {...validation("message")}
              />
              {error("message")}
            </div>
          </div>
        </fieldset>
        <div className="formBottom">
          <button
            className="cta"
            type="submit"
            disabled={!hydrated || status === "submitting"}
          >
            {status === "submitting" ? "Sending..." : "Send project details"}{" "}
            <span aria-hidden="true">↗</span>
          </button>
          <p
            className={`status${status === "error" ? " contactFieldError" : ""}`}
            role="status"
            aria-live="polite"
            aria-atomic="true"
          >
            {status === "success" ? (
              "Thanks — your project details were sent. We’ll get back to you soon."
            ) : status === "error" ? (
              contactError
            ) : status === "submitting" ? (
              "Sending your project details…"
            ) : (
              <>
                Prefer email?{" "}
                <a href={`mailto:${enquiryAddress}`}>{enquiryAddress}</a>
              </>
            )}
          </p>
          <noscript>
            <p className="bodyMd">
              Please email your project details to{" "}
              <a href={`mailto:${enquiryAddress}`}>{enquiryAddress}</a>.
            </p>
          </noscript>
        </div>
      </form>
    </div>
  );
}
