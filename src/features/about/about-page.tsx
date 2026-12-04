import ProfileImage from "@/components/profile-image";
import PageSection from "@/components/ui/page-section";
import SectionHeading from "@/components/ui/section-heading";
import type { AboutContent } from "@/content/types";

export default function AboutPage({ content }: { content: AboutContent }) {
  const about = content.about;

  return (
    <PageSection headingId="about-title">
      <SectionHeading id="about-title" eyebrow={about.eyebrow} title={about.title} />
      <div className="grid gap-x-8 gap-y-6 md:grid-cols-[13rem_minmax(0,1fr)] md:gap-y-8 xl:grid-cols-[15rem_minmax(0,1fr)_18rem] xl:items-center">
        <div className="max-md:mx-auto max-md:w-45 max-md:max-w-full max-md:[&>div]:w-full md:contents">
          <ProfileImage alt={about.imageAlt} />
        </div>
        <div className="space-y-4 text-base leading-7 text-secondary sm:text-lg sm:leading-8 md:max-w-2xl">
          {about.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
        <aside className="rounded-2xl border border-border bg-surface p-6 sm:p-8 md:col-span-2 md:col-start-1 xl:col-span-1 xl:col-start-3 xl:row-start-1">
          <h2 className="text-lg font-semibold tracking-tight text-ink">
            {about.principlesTitle}
          </h2>
          <ol className="mt-6 space-y-5">
            {about.principles.map((principle, index) => (
              <li
                className="flex gap-4 text-sm leading-6 text-secondary sm:text-base"
                key={principle}
              >
                <span className="mt-0.5 font-mono text-xs font-semibold text-brand">
                  0{index + 1}
                </span>
                <span>{principle}</span>
              </li>
            ))}
          </ol>
        </aside>
      </div>
    </PageSection>
  );
}
