import type { Metadata } from "next";
import { CompanyPage } from "@/components/pages/CompanyPage";
import { Contact } from "@/components/home/Contact";
import "./contact.css";

const description =
  "Tell DaraSoft about your software project. Share your goals, current setup and constraints, or contact us directly at contact@dara-soft.com.";
export const metadata: Metadata = {
  title: "Start a Project — Contact DaraSoft",
  description,
  ...(process.env.NEXT_PUBLIC_SITE_URL
    ? { alternates: { canonical: "/contact" } }
    : {}),
  openGraph: {
    title: "Start a Project — Contact DaraSoft",
    description,
    type: "website",
    siteName: "DaraSoft",
    locale: "en_GB",
  },
};
export default function ContactPage() {
  return (
    <CompanyPage route="contact">
      <Contact standalone />
    </CompanyPage>
  );
}
