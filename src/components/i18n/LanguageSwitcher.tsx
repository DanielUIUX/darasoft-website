"use client";
import { Fragment } from "react";
import { usePathname } from "next/navigation";
import { locales, localizedPath } from "@/lib/i18n";
import { useLocale } from "./LocaleProvider";
export function LanguageSwitcher({
  className = "language",
}: {
  className?: string;
}) {
  const locale = useLocale();
  const pathname = usePathname();
  return (
    <div className={className}>
      {locales.map((language, index) => (
        <Fragment key={language}>
          {index > 0 ? <span aria-hidden="true"> / </span> : null}
          {/* A plain link: each language is its own document, loaded in full,
              and VisitSource can add the visit source to the address. */}
          <a
            href={localizedPath(pathname, language)}
            hrefLang={language}
            lang={language}
            aria-current={language === locale ? "page" : undefined}
          >
            {language.toUpperCase()}
          </a>
        </Fragment>
      ))}
    </div>
  );
}
