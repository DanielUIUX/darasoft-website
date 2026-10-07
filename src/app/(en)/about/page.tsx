import Page from "@/components/screens/AboutPage";
import { pageMetadata } from "@/lib/metadata";
export const metadata = pageMetadata("/about", "en");
export default function Route() {
  return <Page locale="en" />;
}
