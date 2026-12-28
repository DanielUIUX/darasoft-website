import Image from "next/image";
import { ScopeFollow } from "./ScopeFollow";
import "./scope-screens.css";

/**
 * Phone screens for the "What we built" rows, one per row.
 * Wide screens: one phone, showing the screen of the row being read.
 * Small screens: every screen, side by side, in a strip the visitor swipes.
 */
export function ScopeScreens({
  screens,
  name,
}: {
  screens: readonly { src: string; title: string }[];
  name: string;
}) {
  return (
    <figure className="scopeScreens" id="scopeScreens" data-reveal>
      {screens.map((screen, index) => (
        <div
          className={`scopeScreen${index === 0 ? " is-active" : ""}`}
          key={screen.src}
        >
          <div className="screenMobile">
            <Image
              src={screen.src}
              alt={`${name}: ${screen.title}`}
              width={780}
              height={1688}
              sizes="(max-width: 860px) 62vw, 320px"
            />
          </div>
          <p>{screen.title}</p>
        </div>
      ))}
      <ScopeFollow />
    </figure>
  );
}
