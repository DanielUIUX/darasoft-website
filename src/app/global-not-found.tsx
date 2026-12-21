/* Plain links on purpose: leaving this page has to load a complete document. */
/* eslint-disable @next/next/no-html-link-for-pages */
import type { Metadata } from "next";
import { Schibsted_Grotesk } from "next/font/google";
import Image from "next/image";
import "./globals.css";
import "./not-found.css";

const sans = Schibsted_Grotesk({
  subsets: ["latin", "latin-ext"],
  display: "swap",
  variable: "--font-sans",
});

export const metadata: Metadata = {
  title: "404 | Darasoft",
  description: "Pagina nu există. Page not found.",
};

// One static page for every unknown address, so it speaks both languages.
export default function GlobalNotFound() {
  return (
    <html lang="ro" className={sans.variable}>
      <body>
        <main className="shell notFound">
          <a className="notFoundLogo" href="/ro" aria-label="Darasoft">
            <Image
              src="/brand/darasoft-logo.png"
              alt=""
              width={470}
              height={114}
              sizes="205px"
              priority
            />
          </a>
          <div className="notFoundBody">
            <p className="notFoundCode">404</p>
            <h1>Pagina nu există.</h1>
            <p>
              Poate a fost mutată sau adresa e scrisă greșit. Poți continua de
              aici:
            </p>
            <nav aria-label="Pagini">
              <a className="cta" href="/ro">
                Prima pagină <span aria-hidden="true">{"\u2192"}</span>
              </a>
              <a href="/ro/work">Proiecte</a>
              <a href="/ro/contact">Contact</a>
            </nav>
            <p className="notFoundEnglish" lang="en">
              Page not found. <a href="/">Go to the English home page</a>
            </p>
          </div>
        </main>
      </body>
    </html>
  );
}
