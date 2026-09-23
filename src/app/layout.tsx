import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "./globals.css";

const origin = process.env.NEXT_PUBLIC_SITE_URL;

export const metadata: Metadata = {
  ...(origin
    ? { metadataBase: new URL(origin), alternates: { canonical: "/" } }
    : {}),
  title: "DaraSoft — Custom software, digital products & AI",
  description:
    "DaraSoft designs and builds custom software, web platforms, mobile apps, AI workflows and digital products for businesses.",
  openGraph: {
    title: "DaraSoft — Custom software, digital products & AI",
    description:
      "Software, product design and engineering — one team from idea to production.",
    type: "website",
    locale: "en_GB",
    siteName: "DaraSoft",
  },
  // This checkpoint is a preview, with no approved production domain.
  robots: { index: false, follow: false },
};

export const viewport: Viewport = {
  themeColor: "#f7f7f3",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body id="top">{children}</body>
    </html>
  );
}
