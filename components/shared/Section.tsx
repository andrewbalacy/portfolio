interface SectionProps {
  id: string;
  title: string;
  children: React.ReactNode;
}

/** Homepage section with its label above the content at every width. */
export default function Section({ id, title, children }: SectionProps) {
  return (
    <section aria-labelledby={id}>
      <h2 id={id} className="mb-5 text-caption/5 font-semibold uppercase tracking-label text-muted">
        {title}
      </h2>
      {children}
    </section>
  );
}
