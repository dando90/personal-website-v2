import type { ReactNode } from "react";

export default function PageSection({
  headingId,
  className = "",
  children,
}: {
  headingId: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <section
      aria-labelledby={headingId}
      className={`px-5 py-12 sm:px-8 sm:py-16 lg:py-20 ${className}`}
    >
      <div className="mx-auto max-w-7xl">{children}</div>
    </section>
  );
}
