import type { FlowStep } from "@/lib/work";

interface ProjectFlowProps {
  label: string;
  steps: FlowStep[];
}

export default function ProjectFlow({ label, steps }: ProjectFlowProps) {
  return (
    <figure className="rounded-lg border border-border p-5">
      <figcaption className="mb-4 text-sm text-muted">{label}</figcaption>
      <ol>
        {steps.map(({ name, detail }) => (
          <li
            key={name}
            className="relative border-l border-subtle pb-4 pl-5 last:border-transparent last:pb-0"
          >
            <span
              aria-hidden="true"
              className="absolute -left-1 top-2 size-[7px] rounded-full bg-muted"
            />
            <span className="block text-foreground">{name}</span>
            <span className="block text-sm text-muted">{detail}</span>
          </li>
        ))}
      </ol>
    </figure>
  );
}
