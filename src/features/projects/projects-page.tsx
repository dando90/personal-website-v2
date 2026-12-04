import Link from "next/link";
import PageSection from "@/components/ui/page-section";
import SectionHeading from "@/components/ui/section-heading";
import ArrowMark from "@/components/ui/arrow-mark";
import type { ProjectsContent } from "@/content/types";
import ProjectCard from "@/features/projects/project-card";

const githubUrl = "https://github.com/dando90";

export default function ProjectsPage({
  content,
}: {
  content: ProjectsContent;
}) {
  return (
    <PageSection headingId="projects-title" className="bg-white/55">
      <SectionHeading
        id="projects-title"
        eyebrow={content.projects.eyebrow}
        title={content.projects.title}
        description={content.projects.description}
      />
      <div className="grid gap-4 md:grid-cols-3 md:gap-5">
        {content.projects.items.map((project) => (
          <ProjectCard
            key={project.id}
            project={project}
            content={content.projects}
          />
        ))}
      </div>
      <Link
        className="group mt-7 inline-flex min-h-11 items-center rounded-lg px-1 py-2 text-sm font-semibold text-brand transition-colors hover:text-brand-hover"
        href={githubUrl}
        rel="noreferrer"
        target="_blank"
      >
        {content.projects.github}
        <ArrowMark />
      </Link>
    </PageSection>
  );
}
