import Page from "@/components/screens/WorkPage";
import { pageMetadata } from "@/lib/metadata";
export const metadata = pageMetadata("/work", "en");
export default function Route() {
  return <Page locale="en" />;
}
