interface SectionProps {
  id: string;
  title: string;
  children: React.ReactNode;
}

/** Homepage section with its label in the margin on wider screens. */
export default function Section({ id, title, children }: SectionProps) {
  return (
    <section
      aria-labelledby={id}
      className="grid gap-y-5 sm:grid-cols-[9rem_minmax(0,1fr)]"
    >
      <h2 id={id} className="text-muted">
        {title}
      </h2>
      <div>{children}</div>
    </section>
  );
}
