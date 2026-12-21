import type { NextConfig } from "next";
import { siteRedirects } from "./src/lib/redirects";
const config: NextConfig = {
  poweredByHeader: false,
  agentRules: false,
  devIndicators: false,
  // The site has two root layouts, so the 404 page needs its own document.
  experimental: { globalNotFound: true },
  async redirects() {
    return siteRedirects;
  },
};
export default config;
