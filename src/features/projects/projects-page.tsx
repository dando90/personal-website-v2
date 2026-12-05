import Link from "next/link";
import PageSection from "@/components/ui/page-section";
import SectionHeading from "@/components/ui/section-heading";
import LinkIcon from "@/components/ui/link-icon";
import type { ProjectsContent } from "@/content/types";
import ProjectCard from "@/features/projects/project-card";
import type { ProjectId } from "@/lib/project-assets";

const githubUrl = "https://github.com/dando90";
const featuredIds: readonly ProjectId[] = ["hostList", "driveSync"];
const projectOrder: readonly ProjectId[] = [
  "imapMailMcp",
  "hostList",
  "driveSync",
  "phpRestApi",
  "personalWebsiteV2",
  "reactNyTimesClone",
  "bookFinder",
  "personalWebsiteV1",
  "counterJavaScript",
];

function projectRank(id: ProjectId) {
  const index = projectOrder.indexOf(id);
  return index === -1 ? projectOrder.length : index;
}

export default function ProjectsPage({
  content,
}: {
  content: ProjectsContent;
}) {
  const projects = [...content.projects.items].sort(
    (first, second) => projectRank(first.id) - projectRank(second.id),
  );

  return (
    <PageSection headingId="projects-title" className="bg-white/55">
      <SectionHeading
        id="projects-title"
        eyebrow={content.projects.eyebrow}
        title={content.projects.title}
        description={content.projects.description}
      />
      <div className="grid gap-4 md:grid-cols-3 md:gap-5">
        {projects.map((project) => (
          <ProjectCard
            key={project.id}
            project={project}
            content={content.projects}
            featured={featuredIds.includes(project.id)}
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
        <LinkIcon kind="external" />
      </Link>
    </PageSection>
  );
}
