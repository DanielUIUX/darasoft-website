"use client";
import { useSyncExternalStore, type ReactNode } from "react";
import { useTranslator } from "@/components/i18n/LocaleProvider";

export type FilterPanel = {
  /** Value used in `?filter=`. */
  id: string;
  label: string;
  count: number;
  content: ReactNode;
};

const ALL = "all";
const CHANGE = "projectfilterchange";

function subscribe(onChange: () => void) {
  window.addEventListener("popstate", onChange);
  window.addEventListener(CHANGE, onChange);
  return () => {
    window.removeEventListener("popstate", onChange);
    window.removeEventListener(CHANGE, onChange);
  };
}
const readFilter = () =>
  new URLSearchParams(window.location.search).get("filter") ?? ALL;
const serverFilter = () => ALL;

/**
 * Filter buttons above the project groups. Every group stays in the page and
 * is only hidden, so scroll reveals keep working; the choice lives in the URL
 * (`/work?filter=design`) so it can be linked to.
 */
export function ProjectFilter({
  panels,
  label,
}: {
  panels: FilterPanel[];
  label: string;
}) {
  const t = useTranslator();
  const requested = useSyncExternalStore(subscribe, readFilter, serverFilter);
  const active = panels.some((panel) => panel.id === requested)
    ? requested
    : ALL;
  const total = panels.reduce((sum, panel) => sum + panel.count, 0);

  const choose = (id: string) => {
    const url = new URL(window.location.href);
    if (id === ALL) url.searchParams.delete("filter");
    else url.searchParams.set("filter", id);
    window.history.replaceState(window.history.state, "", url);
    window.dispatchEvent(new Event(CHANGE));
  };

  const options = [
    { id: ALL, label: "All", count: total },
    ...panels.map(({ id, label, count }) => ({ id, label, count })),
  ];

  return (
    <>
      <div className="projectFilter" role="group" aria-label={t(label)}>
        {options.map((option) => (
          <button
            key={option.id}
            type="button"
            className="projectFilterButton"
            aria-pressed={active === option.id}
            onClick={() => choose(option.id)}
          >
            {t(option.label)}
            <span className="projectFilterCount">{option.count}</span>
          </button>
        ))}
      </div>
      {panels.map((panel) => (
        <div
          key={panel.id}
          className="projectFilterPanel"
          hidden={active !== ALL && active !== panel.id}
        >
          {panel.content}
        </div>
      ))}
    </>
  );
}
