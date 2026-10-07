import { notFound } from "next/navigation";
import { CaseStudy } from "@/components/work/CaseStudy";
import { projects, getProject } from "@/lib/projects";
import { pageMetadata } from "@/lib/metadata";
type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}
export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  return pageMetadata("/work/" + slug, "en");
}
export default async function Route({ params }: Props) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();
  return <CaseStudy project={project} locale="en" />;
}
