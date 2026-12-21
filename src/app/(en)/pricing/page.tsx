import Page from "@/components/screens/PricingPage";
import { pageMetadata } from "@/lib/metadata";
export const metadata = pageMetadata("/pricing", "en");
export default function Route() {
  return <Page locale="en" />;
}
