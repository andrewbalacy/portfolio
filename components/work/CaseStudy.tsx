import { WORK, type WorkItem } from "@/lib/work";
import TextLink from "@/components/shared/TextLink";
import WorkExhibit from "./WorkExhibit";
import WorkLinks from "./WorkLinks";

function Row({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="grid gap-x-16 gap-y-3 border-t border-border py-8 md:grid-cols-[1fr_2fr] md:py-10">
      <h2 className="font-medium text-foreground">{title}</h2>
      <div className="max-w-2xl space-y-3 leading-relaxed text-muted">
        {children}
      </div>
    </section>
  );
}

function Facts({ items }: { items: string[] }) {
  return (
    <ul className="space-y-3">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}

export default function CaseStudy({ item }: { item: WorkItem }) {
  const next = WORK[(WORK.indexOf(item) + 1) % WORK.length];

  return (
    <article className="container-portfolio pb-16 pt-28 md:pb-24 md:pt-36">
      <TextLink href="/#work">All work</TextLink>

      <div className="mt-8 grid items-start gap-x-16 gap-y-12 md:grid-cols-2">
        <header>
          <h1 className="text-4xl font-semibold tracking-display text-foreground sm:text-6xl">
            {item.name}
          </h1>
          <p className="mt-3 text-muted">{item.status}</p>
          <p className="mt-8 text-lg leading-relaxed text-foreground">
            {item.summary}
          </p>
          <div className="mt-6 flex flex-wrap gap-x-6">
            <WorkLinks item={item} />
          </div>
        </header>
        <WorkExhibit
          exhibit={item.exhibit}
          sizes="(min-width: 72rem) 31rem, (min-width: 48rem) 45vw, 90vw"
          eager
        />
      </div>

      <div className="mt-16 md:mt-24">
        <Row title="Problem">
          <p>{item.problem}</p>
        </Row>
        <Row title="Approach">
          <p>{item.approach}</p>
        </Row>
        <Row title="Architecture">
          <p>{item.architecture}</p>
          <p className="text-foreground">{item.stack.join(", ")}</p>
        </Row>
        <Row title="My part">
          <p>{item.myPart}</p>
        </Row>
        <Row title="AI’s part">
          <p>{item.aiPart}</p>
        </Row>
        <Row title="Results">
          <Facts items={item.results} />
        </Row>
        <Row title="Limits">
          <Facts items={item.limits} />
        </Row>
      </div>

      <p className="border-t border-border pt-8 text-muted">
        Next:{" "}
        <TextLink href={`/work/${next.slug}`} label={`Next case study: ${next.name}`}>
          {next.name}
        </TextLink>
      </p>
    </article>
  );
}
