import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { siteConfig } from "@/config/site";
import { getProjectBySlug, projectsData } from "@/data/projects";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { ProjectStoryView } from "@/components/projects/ProjectStoryView";

interface ProjectPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return projectsData.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) {
    return { title: `Project Not Found — ${siteConfig.companyName}` };
  }
  return {
    title: `${project.name} — ${siteConfig.companyName}`,
    description: project.shortDescription,
  };
}

export default async function ProjectDetailPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const currentIdx = projectsData.findIndex((p) => p.slug === slug);
  const nextProject = projectsData[(currentIdx + 1) % projectsData.length];

  return (
    <>
      <Navbar />
      <main>
        <ProjectStoryView project={project} nextProject={nextProject} />
      </main>
      <Footer />
    </>
  );
}
