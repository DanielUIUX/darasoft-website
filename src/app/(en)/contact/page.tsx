import Page from "@/components/screens/ContactPage";
import { pageMetadata } from "@/lib/metadata";
export const metadata = pageMetadata("/contact", "en");
export default function Route() {
  return <Page locale="en" />;
}
