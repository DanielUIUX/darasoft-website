import type { ReactNode } from "react";
import { Document } from "@/components/i18n/Document";
export {
  rootMetadata as metadata,
  siteViewport as viewport,
} from "@/lib/metadata";
export default function Layout({ children }: { children: ReactNode }) {
  return <Document locale="en">{children}</Document>;
}
