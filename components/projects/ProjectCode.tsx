interface ProjectCodeProps {
  label: string;
  source: string;
}

export default function ProjectCode({ label, source }: ProjectCodeProps) {
  return (
    <figure className="min-w-0 rounded-lg border border-border">
      <figcaption className="px-5 pt-5 text-sm text-muted">{label}</figcaption>
      <pre
        role="region"
        tabIndex={0}
        aria-label={label}
        className="focus-ring overflow-x-auto p-5 font-mono text-[13px] leading-relaxed text-foreground"
      >
        <code>{source}</code>
      </pre>
    </figure>
  );
}
