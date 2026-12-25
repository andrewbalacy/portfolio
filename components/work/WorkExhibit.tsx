import Image from "next/image";
import type { Exhibit, FlowStep } from "@/lib/work";

function Flow({ steps }: { steps: FlowStep[] }) {
  return (
    <ol className="p-6 sm:p-8">
      {steps.map(({ name, detail }) => (
        <li
          key={name}
          className="relative border-l border-subtle pb-7 pl-6 last:border-transparent last:pb-0"
        >
          <span
            aria-hidden="true"
            className="absolute -left-[5px] top-1.5 size-[9px] rounded-full border border-muted bg-surface"
          />
          <p className="font-medium leading-6 text-foreground">{name}</p>
          <p className="text-sm leading-relaxed text-muted">{detail}</p>
        </li>
      ))}
    </ol>
  );
}

interface WorkExhibitProps {
  exhibit: Exhibit;
  /** CSS `sizes` for image exhibits, which differ between pages. */
  sizes: string;
  eager?: boolean;
}

/** One piece of evidence per project: a data flow, a code excerpt or a screenshot. */
export default function WorkExhibit({ exhibit, sizes, eager }: WorkExhibitProps) {
  return (
    <figure className="min-w-0">
      <div className="overflow-hidden rounded-xl border border-border bg-surface">
        {exhibit.kind === "flow" && <Flow steps={exhibit.steps} />}
        {exhibit.kind === "code" && (
          <pre
            role="region"
            tabIndex={0}
            aria-label={exhibit.label}
            className="focus-ring overflow-x-auto p-6 font-mono text-[13px] leading-relaxed text-foreground sm:p-8"
          >
            <code>{exhibit.code}</code>
          </pre>
        )}
        {exhibit.kind === "image" && (
          <Image
            src={exhibit.src}
            alt={exhibit.alt}
            width={exhibit.width}
            height={exhibit.height}
            sizes={sizes}
            loading={eager ? "eager" : "lazy"}
            className="mx-auto h-auto w-full"
            style={{ maxWidth: exhibit.width }}
          />
        )}
      </div>
      <figcaption className="mt-3 text-sm text-muted">{exhibit.label}</figcaption>
    </figure>
  );
}
