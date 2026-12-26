interface SectionProps {
  id: string;
  title: string;
  children: React.ReactNode;
}

/** Homepage section with its label above the content at every width. */
export default function Section({ id, title, children }: SectionProps) {
  return (
    <section aria-labelledby={id}>
      <h2 id={id} className="mb-5 text-sm font-medium text-muted">
        {title}
      </h2>
      {children}
    </section>
  );
}
