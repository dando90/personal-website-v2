import PageSection from "@/components/ui/page-section";
import SectionHeading from "@/components/ui/section-heading";
import ContactForm from "@/features/contact/contact-form";
import type { ContactContent } from "@/content/types";

export default function ContactPage({ content }: { content: ContactContent }) {
  return (
    <PageSection headingId="contact-title">
      <SectionHeading
        id="contact-title"
        eyebrow={content.contact.eyebrow}
        title={content.contact.title}
        description={content.contact.description}
      />
      <div className="w-full max-w-2xl rounded-2xl border border-border bg-surface p-6 sm:p-8">
        <ContactForm copy={content.contact.form} />
      </div>
    </PageSection>
  );
}
