/**
 * Addresses of the previous WordPress site that people and search engines may
 * still open. Its content was in English, so they lead to the English pages,
 * except the Romanian home page and case study. Leftover theme demo pages are
 * not listed: they correctly return 404.
 */
const moved: Record<string, string> = {
  "/acasa": "/ro",
  "/about-us": "/about",
  "/our-team": "/about",
  "/parteners": "/about",
  "/testimonials": "/about",
  "/contact-us": "/contact",
  "/privacy-policy": "/privacy",
  "/pricing": "/services",
  "/faqs": "/services",
  "/ai-features": "/services",
  "/web-development": "/services/web-platforms",
  "/mobile-app-development": "/services/mobile-apps",
  "/ui-ux-design": "/services/ui-ux-design",
  "/portofolio": "/work",
  "/portfolio": "/work",
  "/our-work-1": "/work",
  "/our-work-3": "/work",
  "/portfoliocategory/ui-ux-design": "/work?filter=design",
  "/portfoliocategory/web-development": "/work?filter=built",
  "/category/studiu-de-caz-ro": "/ro/work",
  "/studiu-de-caz-eldad": "/ro/work/eldad",
  "/portfolio/terrapav-industrial-presentation-website-case-study":
    "/work/terrapav",
  "/portfolio/furniture-e-commerce-ui-ux-design": "/work/furniture-shop",
  "/portfolio/skillforgehub-online-learning-platform-ui-ux-design":
    "/work/skillforgehub",
  "/portfolio/kriptomat-crypto-trading-platform-website": "/work/kriptomat",
  "/portfolio/pc-generations-ecommerce-ui-ux-design-case-study":
    "/work/pc-generations",
  "/portfolio/storytimes-ai-personalized-childrens-books-platform":
    "/work/storytimes",
  "/portfolio/blueberrycurrant-industrial-frozen-fruit-supplier-website":
    "/work/blueberrycurrant",
  "/portfolio/eldad-complex-presentation-website-case-study": "/work/eldad",
  "/portfolio/bulbi-de-crini-ecommerce-website": "/work/bulbi-de-crini",
  "/portfolio/luxury-watch-woocommerce": "/work/luxury-watch",
  "/portfolio/aventage-travel-travel-agency-website": "/work/aventage-travel",
  "/portfolio/real-estate": "/work/homebag",
  // Solutions was merged into Services.
  "/solutions": "/services",
  "/ro/solutions": "/ro/services",
};

export const siteRedirects = Object.entries(moved).map(
  ([source, destination]) => ({ source, destination, permanent: true }),
);
