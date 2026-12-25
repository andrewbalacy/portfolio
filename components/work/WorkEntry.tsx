import type { WorkItem } from "@/lib/work";

const LINK =
  "focus-ring inline-block py-1 text-sm text-foreground underline decoration-subtle underline-offset-4 transition-colors hover:decoration-foreground";

export default function WorkEntry({ item }: { item: WorkItem }) {
  return (
    <article
      aria-labelledby={item.id}
      className="grid gap-x-16 gap-y-6 border-t border-border py-10 md:grid-cols-[1fr_2fr] md:py-12"
    >
      <div>
        <h3
          id={item.id}
          className="text-2xl font-semibold tracking-heading text-foreground"
        >
          {item.name}
        </h3>
        <p className="mt-2 text-sm text-muted">{item.status}</p>
        {item.links.length > 0 && (
          <p className="mt-4 flex gap-5">
            {item.links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${item.name} ${link.label.toLowerCase()}, opens in a new tab`}
                className={LINK}
              >
                {link.label}
              </a>
            ))}
          </p>
        )}
      </div>

      <div className="max-w-2xl text-base leading-relaxed text-muted">
        <p>{item.problem}</p>
        <p className="mt-3 text-foreground">{item.built}</p>
        <p className="mt-3">
          <span className="text-foreground">Limits: </span>
          {item.limits}
        </p>
        <details className="mt-5">
          <summary className="focus-ring cursor-pointer py-1 text-sm text-foreground">
            How it was built
            <span className="sr-only">: {item.name}</span>
          </summary>
          <dl className="mt-3 grid gap-x-8 gap-y-1 text-sm leading-relaxed sm:grid-cols-[8rem_1fr] sm:gap-y-3">
            {item.details.map(({ label, text }) => (
              <div key={label} className="contents">
                <dt className="text-foreground">{label}</dt>
                <dd className="mb-3 sm:mb-0">{text}</dd>
              </div>
            ))}
          </dl>
        </details>
      </div>
    </article>
  );
}
