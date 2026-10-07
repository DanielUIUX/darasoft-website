import Page from "@/components/screens/HomePage";
import { pageMetadata } from "@/lib/metadata";
export const metadata = pageMetadata("/", "en");
export default function Route() {
  return <Page locale="en" />;
}
