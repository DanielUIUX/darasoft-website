import { TermsPage } from "@/components/screens/LegalPage";
import { pageMetadata } from "@/lib/metadata";
export const metadata = pageMetadata("/terms", "en");
export default function Route() {
  return <TermsPage locale="en" />;
}
