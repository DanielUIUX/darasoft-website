import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CaseStudy } from "@/components/work/CaseStudy";
import { getProject, projects } from "@/lib/projects";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();
  const title = `${project.name} — ${project.status} | DaraSoft`;
  return {
    title,
    description: project.summary,
    ...(process.env.NEXT_PUBLIC_SITE_URL
      ? { alternates: { canonical: `/work/${slug}` } }
      : {}),
    openGraph: {
      title,
      description: project.summary,
      type: "website",
      siteName: "DaraSoft",
      locale: "en_GB",
    },
  };
}
export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();
  return <CaseStudy project={project} />;
}
