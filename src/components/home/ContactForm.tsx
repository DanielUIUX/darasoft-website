"use client";
import Link from "next/link";
import { localizedPath } from "@/lib/i18n";
import { useLocale, useTranslator } from "@/components/i18n/LocaleProvider";

import {
  useEffect,
  useId,
  useRef,
  useState,
  useSyncExternalStore,
  type FormEvent,
  type KeyboardEvent,
} from "react";
import {
  contactError,
  enquiryAddress,
  projectTypes,
  serviceProjectTypes,
  validateEnquiry,
  type ProjectType,
  type EnquiryErrors,
} from "@/lib/enquiry";
import { visitSource } from "@/components/navigation/VisitSource";
import "./contact-form.css";
const subscribe = () => () => {};
const readSearch = () => window.location.search;
const noSearch = () => "";

function ProjectTypeSelect({
  id,
  invalid,
  describedBy,
}: {
  id: string;
  invalid: boolean;
  describedBy?: string;
}) {
  const t = useTranslator();
  const rootRef = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);
  const search = useSyncExternalStore(subscribe, readSearch, noSearch);
  const preset =
    serviceProjectTypes[new URLSearchParams(search).get("service") ?? ""];
  // null until the visitor picks: the URL preset (or the first type) applies.
  const [picked, setPicked] = useState<ProjectType | null>(null);
  const selected = picked ?? preset ?? projectTypes[0];
  const listId = `${id}-options`;

  const focusOption = (index: number) => {
    const options =
      rootRef.current?.querySelectorAll<HTMLButtonElement>("[role='option']");
    options?.[Math.max(0, Math.min(index, options.length - 1))]?.focus();
  };

  const choose = (option: ProjectType) => {
    setPicked(option);
    setOpen(false);
    requestAnimationFrame(() =>
      rootRef.current
        ?.querySelector<HTMLButtonElement>(".projectSelectButton")
        ?.focus(),
    );
  };

  const handleButtonKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    if (!["ArrowDown", "ArrowUp", "Home", "End"].includes(event.key)) return;
    event.preventDefault();
    setOpen(true);
    const current = projectTypes.indexOf(selected);
    const next =
      event.key === "Home"
        ? 0
        : event.key === "End"
          ? projectTypes.length - 1
          : event.key === "ArrowUp"
            ? Math.max(0, current - 1)
            : Math.min(projectTypes.length - 1, current + 1);
    requestAnimationFrame(() => focusOption(next));
  };

  const handleOptionKeyDown = (
    event: KeyboardEvent<HTMLButtonElement>,
    index: number,
  ) => {
    if (event.key === "Escape") {
      event.preventDefault();
      setOpen(false);
      rootRef.current
        ?.querySelector<HTMLButtonElement>(".projectSelectButton")
        ?.focus();
      return;
    }
    if (!["ArrowDown", "ArrowUp", "Home", "End"].includes(event.key)) return;
    event.preventDefault();
    const next =
      event.key === "Home"
        ? 0
        : event.key === "End"
          ? projectTypes.length - 1
          : event.key === "ArrowUp"
            ? index - 1
            : index + 1;
    focusOption(next);
  };

  useEffect(() => {
    const root = rootRef.current;
    const form = root?.closest("form");
    const close = (event: PointerEvent) => {
      if (!root?.contains(event.target as Node)) setOpen(false);
    };
    const reset = () => {
      setPicked(projectTypes[0]);
      setOpen(false);
    };
    document.addEventListener("pointerdown", close);
    form?.addEventListener("reset", reset);
    return () => {
      document.removeEventListener("pointerdown", close);
      form?.removeEventListener("reset", reset);
    };
  }, []);

  return (
    <div className={`projectSelect${open ? " isOpen" : ""}`} ref={rootRef}>
      <input type="hidden" name="projectType" value={selected} />
      <button
        id={id}
        className="projectSelectButton"
        type="button"
        data-contact-field="projectType"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listId}
        aria-invalid={invalid || undefined}
        aria-describedby={describedBy}
        onClick={() => setOpen((value) => !value)}
        onKeyDown={handleButtonKeyDown}
      >
        <span>{t(selected)}</span>
        <span className="projectSelectArrow" aria-hidden="true" />
      </button>
      <div
        className="projectSelectMenu"
        id={listId}
        role="listbox"
        data-lenis-prevent=""
        aria-label={t("What do you need?")}
        hidden={!open}
      >
        {projectTypes.map((option, index) => (
          <button
            key={option}
            type="button"
            role="option"
            tabIndex={option === selected ? 0 : -1}
            aria-selected={option === selected}
            onClick={() => choose(option)}
            onKeyDown={(event) => handleOptionKeyDown(event, index)}
          >
            <span>{t(option)}</span>
            <span aria-hidden="true">{option === selected ? "✓" : ""}</span>
          </button>
        ))}
      </div>
    </div>
  );
}

export function ContactForm() {
  const locale = useLocale();
  const t = useTranslator();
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
        {t(errors[name])}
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
      form
        .querySelector<HTMLElement>(
          `[data-contact-field="${first}"], [name="${first}"]`,
        )
        ?.focus();
      return;
    }
    sending.current = true;
    setErrors({});
    setStatus("submitting");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...result.enquiry,
          ...visitSource(),
          website: data.website,
        }),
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
        noValidate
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
          <label htmlFor={fieldId("website")}>
            {t("Leave this field empty")}
          </label>
          <input
            id={fieldId("website")}
            name="website"
            autoComplete="off"
            tabIndex={-1}
          />
        </div>
        <fieldset className="contactFields" disabled={status === "submitting"}>
          <legend className="srOnly">{t("Project enquiry")}</legend>
          <div className="formGrid">
            <div className="field">
              <label htmlFor={fieldId("name")}>{t("Name")}</label>
              <input
                id={fieldId("name")}
                name="name"
                autoComplete="name"
                placeholder={t("Your name")}
                maxLength={120}
                required
                {...validation("name")}
              />
              {error("name")}
            </div>
            <div className="field">
              <label htmlFor={fieldId("email")}>{t("Email")}</label>
              <input
                id={fieldId("email")}
                name="email"
                type="email"
                autoComplete="email"
                placeholder={t("name@company.com")}
                maxLength={254}
                required
                {...validation("email")}
              />
              {error("email")}
            </div>
            <div className="field">
              <label htmlFor={fieldId("company")}>{t("Company")}</label>
              <input
                id={fieldId("company")}
                name="company"
                autoComplete="organization"
                placeholder={t("Company name")}
                maxLength={200}
                {...validation("company")}
              />
              {error("company")}
            </div>
            <div className="field">
              <label htmlFor={fieldId("projectType")}>
                {t("What do you need?")}
              </label>
              <ProjectTypeSelect
                id={fieldId("projectType")}
                invalid={!!errors.projectType}
                describedBy={
                  errors.projectType ? fieldId("projectType-error") : undefined
                }
              />
              {error("projectType")}
            </div>
            <div className="field full">
              <label htmlFor={fieldId("message")}>
                {t("Tell us about the problem")}
              </label>
              <textarea
                id={fieldId("message")}
                name="message"
                placeholder={t("A few lines are enough to start.")}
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
            {t(status === "submitting" ? "Sending..." : "Send project details")}{" "}
            <span aria-hidden="true">{"\u2192"}</span>
          </button>
          <p
            className={`status${status === "error" ? " contactFieldError" : ""}`}
            role="status"
            aria-live="polite"
            aria-atomic="true"
          >
            {t(
              status === "success" ? (
                "Thanks, your message was sent. We’ll reply by email, usually with a few questions about your project."
              ) : status === "error" ? (
                contactError
              ) : status === "submitting" ? (
                "Sending your project details…"
              ) : (
                <>
                  {t("Prefer email?")}{" "}
                  <a href={localizedPath(`mailto:${enquiryAddress}`, locale)}>
                    {t(enquiryAddress)}
                  </a>
                </>
              ),
            )}
          </p>
          <p className="formPrivacy">
            {t("We only use your details to reply.")}{" "}
            <Link href={localizedPath("/privacy", locale)}>
              {t("Privacy policy")}
            </Link>
          </p>
          <noscript>
            <p className="bodyMd">
              {t("Please email your project details to")}{" "}
              <a href={localizedPath(`mailto:${enquiryAddress}`, locale)}>
                {t(enquiryAddress)}
              </a>
              {"."}
            </p>
          </noscript>
        </div>
      </form>
    </div>
  );
}
