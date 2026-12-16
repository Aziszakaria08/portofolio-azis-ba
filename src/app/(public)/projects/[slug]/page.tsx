import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CaseStudyHeader } from "@/components/sections/CaseStudyHeader";
import { CaseStudyNarrative } from "@/components/sections/CaseStudyNarrative";
import {
  getAllProjectSlugs,
  getProjectBySlug,
} from "@/lib/supabase/queries";

export const revalidate = 3600;

interface ProjectDetailPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const slugs = await getAllProjectSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: ProjectDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);

  if (!project) {
    return {
      title: "Studi Kasus Tidak Ditemukan",
    };
  }

  return {
    title: project.title,
    description: `${project.client_name} (${project.period_label}) — ${project.impact}`,
    openGraph: {
      title: `${project.title} | Azis Zakaria`,
      description: project.impact,
      images: project.thumbnail_url ? [project.thumbnail_url] : undefined,
    },
  };
}

export default async function ProjectDetailPage({
  params,
}: ProjectDetailPageProps) {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  return (
    <article className="mx-auto max-w-5xl px-4 pb-20 pt-10 sm:px-6 sm:pt-14">
      <CaseStudyHeader project={project} />
      <CaseStudyNarrative project={project} />
    </article>
  );
}
