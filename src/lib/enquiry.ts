export const enquiryAddress = "contact@dara-soft.com";
export const contactError =
  "We couldn’t send your message. Please email us directly at contact@dara-soft.com.";
export const projectTypes = [
  "Web platform",
  "Mobile app",
  "Online store",
  "UI/UX design",
  "Improving an existing product",
  "Not sure yet",
] as const;
export type ProjectType = (typeof projectTypes)[number];
/** `/contact?service=…` preselects the matching project type. */
export const serviceProjectTypes: Readonly<Record<string, ProjectType>> = {
  web: "Web platform",
  mobile: "Mobile app",
  commerce: "Online store",
  design: "UI/UX design",
  improve: "Improving an existing product",
};
export type Enquiry = {
  name: string;
  company: string;
  email: string;
  projectType: (typeof projectTypes)[number];
  message: string;
};
export type EnquiryErrors = Partial<Record<keyof Enquiry, string>>;
export type EnquiryResult =
  { valid: false; errors: EnquiryErrors } | { valid: true; enquiry: Enquiry };

// Shared client/server validation. Provider configuration stays in the route handler.
export function validateEnquiry(input: unknown): EnquiryResult {
  const data =
    input && typeof input === "object"
      ? (input as Record<string, unknown>)
      : {};
  const read = (key: string) =>
    typeof data[key] === "string" ? data[key].trim() : "";
  const name = read("name"),
    company = read("company"),
    email = read("email"),
    projectType = read("projectType"),
    message = read("message");
  const errors: EnquiryErrors = {};
  if (!name || name.length > 120)
    errors.name = "Enter your name (up to 120 characters).";
  if (company.length > 200)
    errors.company = "Use up to 200 characters for the company name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 254)
    errors.email = "Enter a valid email address.";
  if (!projectTypes.some((type) => type === projectType))
    errors.projectType = "Choose a project type.";
  if (message.length < 10 || message.length > 3000)
    errors.message = "Tell us about the problem in 10–3,000 characters.";
  if (Object.keys(errors).length) return { valid: false, errors };
  return {
    valid: true,
    enquiry: {
      name,
      company,
      email,
      projectType: projectType as Enquiry["projectType"],
      message,
    },
  };
}
