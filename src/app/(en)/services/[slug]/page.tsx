import { notFound } from "next/navigation";
import ServiceDetailPage from "@/components/screens/ServiceDetailPage";
import { pageMetadata } from "@/lib/metadata";
import { getServicePage, servicePages } from "@/lib/service-pages";
type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export function generateStaticParams() {
  return servicePages.map(({ slug }) => ({ slug }));
}
export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  return pageMetadata("/services/" + slug, "en");
}
export default async function Route({ params }: Props) {
  const { slug } = await params;
  const service = getServicePage(slug);
  if (!service) notFound();
  return <ServiceDetailPage service={service} locale="en" />;
}
