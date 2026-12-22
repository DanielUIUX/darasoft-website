import type { NextConfig } from "next";
import { siteRedirects } from "./src/lib/redirects";
const config: NextConfig = {
  poweredByHeader: false,
  agentRules: false,
  devIndicators: false,
  // The site has two root layouts, so the 404 page needs its own document.
  experimental: { globalNotFound: true },
  // The hero film is large and versioned in its URL; keep it in the browser.
  async headers() {
    return [
      {
        source: "/hero-video/:path*",
        headers: [{ key: "Cache-Control", value: "public, max-age=2592000" }],
      },
    ];
  },
  async redirects() {
    return siteRedirects;
  },
};
export default config;
