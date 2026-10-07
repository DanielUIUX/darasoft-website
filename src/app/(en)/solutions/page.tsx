import Page from "@/components/screens/SolutionsPage";
import { pageMetadata } from "@/lib/metadata";
export const metadata = pageMetadata("/solutions", "en");
export default function Route() {
  return <Page locale="en" />;
}
