import { type Locale } from "@/lib/i18n";
import { CompanyPage } from "@/components/pages/CompanyPage";
import { Contact } from "@/components/home/Contact";
import "@/app/contact/contact.css";
export default function ContactPage({
  locale = "en",
}: {
  locale?: Locale;
} = {}) {
  return (
    <CompanyPage route="contact" locale={locale}>
      <Contact standalone locale={locale} />
    </CompanyPage>
  );
}
