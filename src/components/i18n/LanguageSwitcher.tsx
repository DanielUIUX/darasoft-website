"use client";
import Link from "next/link";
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
          <Link
            href={localizedPath(pathname, language)}
            hrefLang={language}
            lang={language}
            aria-current={language === locale ? "page" : undefined}
          >
            {language.toUpperCase()}
          </Link>
        </Fragment>
      ))}
    </div>
  );
}
