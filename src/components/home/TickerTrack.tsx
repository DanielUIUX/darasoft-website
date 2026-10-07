import type { ReactNode } from "react";
type TickerProps = {
  trackClass: string;
  setClass: string;
  items: readonly ReactNode[];
};
/** Two identical groups form one seamless CSS-only loop. */
export function Ticker({ trackClass, setClass, items }: TickerProps) {
  return (
    <div className={trackClass} data-ticker="">
      {[false, true].map((duplicate) => (
        <div
          key={String(duplicate)}
          className={setClass}
          aria-hidden={duplicate || undefined}
        >
          {[0, 1].map((repeat) =>
            items.map((item, index) => (
              <span
                key={repeat + "-" + index}
                data-ticker-repeat={repeat || undefined}
                aria-hidden={repeat === 1 || undefined}
              >
                {item}
              </span>
            )),
          )}
        </div>
      ))}
    </div>
  );
}
