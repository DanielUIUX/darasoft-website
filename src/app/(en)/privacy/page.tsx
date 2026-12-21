import { PrivacyPage } from "@/components/screens/LegalPage";
import { pageMetadata } from "@/lib/metadata";
export const metadata = pageMetadata("/privacy", "en");
export default function Route() {
  return <PrivacyPage locale="en" />;
}
