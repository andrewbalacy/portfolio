import Link from "next/link";
import type { WorkItem } from "@/lib/work";
import TextLink from "@/components/shared/TextLink";
import WorkExhibit from "./WorkExhibit";
import WorkLinks from "./WorkLinks";

export default function WorkEntry({ item }: { item: WorkItem }) {
  const href = `/work/${item.slug}`;

  return (
    <article
      aria-labelledby={item.slug}
      className="grid gap-x-16 gap-y-10 border-t border-border py-14 md:grid-cols-2 md:py-20"
    >
      <div>
        <h3
          id={item.slug}
          className="text-3xl font-semibold tracking-heading text-foreground sm:text-4xl"
        >
          <Link href={href} className="focus-ring hover:underline hover:decoration-1 hover:underline-offset-8">
            {item.name}
          </Link>
        </h3>
        <p className="mt-2 text-muted">{item.field}</p>
        <p className="mt-6 max-w-lg text-lg leading-relaxed text-foreground">
          {item.summary}
        </p>
        <ul className="mt-6 max-w-lg space-y-2 leading-relaxed text-muted">
          {item.proof.map((fact) => (
            <li key={fact}>{fact}</li>
          ))}
        </ul>
        <div className="mt-6 flex flex-wrap gap-x-6">
          <TextLink href={href} label={`Case study: ${item.name}`}>
            Case study
          </TextLink>
          <WorkLinks item={item} />
        </div>
      </div>
      <WorkExhibit
        exhibit={item.exhibit}
        sizes="(min-width: 72rem) 31rem, (min-width: 48rem) 45vw, 90vw"
      />
    </article>
  );
}
