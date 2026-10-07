import Page from "@/components/screens/ServicesPage";
import { pageMetadata } from "@/lib/metadata";
export const metadata = pageMetadata("/services", "en");
export default function Route() {
  return <Page locale="en" />;
}
