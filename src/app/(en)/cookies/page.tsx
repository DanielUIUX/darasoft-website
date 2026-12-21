import { CookiesPage } from "@/components/screens/LegalPage";
import { pageMetadata } from "@/lib/metadata";
export const metadata = pageMetadata("/cookies", "en");
export default function Route() {
  return <CookiesPage locale="en" />;
}
