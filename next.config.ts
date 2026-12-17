import type { NextConfig } from "next";
const config: NextConfig = {
  poweredByHeader: false,
  agentRules: false,
  devIndicators: false,
  // Solutions was merged into Services.
  async redirects() {
    return [
      { source: "/solutions", destination: "/services", permanent: true },
      { source: "/ro/solutions", destination: "/ro/services", permanent: true },
    ];
  },
};
export default config;
