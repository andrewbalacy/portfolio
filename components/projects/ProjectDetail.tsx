import Image from "next/image";
import TextLink from "@/components/shared/TextLink";
import { SCREENSHOT_WIDTH, type WorkItem } from "@/lib/work";
import ProjectCode from "./ProjectCode";
import ProjectFlow from "./ProjectFlow";
import ProjectIcon from "./ProjectIcon";

function Row({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="grid gap-x-6 gap-y-1.5 border-t border-border py-5 sm:grid-cols-[7rem_minmax(0,1fr)]">
      <dt className="text-foreground">{label}</dt>
      <dd className="space-y-3">{children}</dd>
    </div>
  );
}

function Facts({ items }: { items: string[] }) {
  return (
    <ul className="space-y-2.5">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}

interface ProjectDetailProps {
  item: WorkItem;
  /** Points the dialog's or page's accessible name at the project title. */
  titleId: string;
}

/** The full story of one project, shared by the dialog and the standalone page. */
export default function ProjectDetail({ item, titleId }: ProjectDetailProps) {
  return (
    <article className="leading-relaxed text-muted">
      <header>
        <ProjectIcon id={item.slug} />
        <h1
          id={titleId}
          className="mt-5 text-2xl font-semibold tracking-heading text-foreground"
        >
          {item.name}
        </h1>
        <p>{item.tagline}</p>
        <p className="mt-5 text-pretty text-foreground">{item.summary}</p>
        {item.links.length > 0 && (
          <p className="mt-3 flex flex-wrap gap-x-6">
            {item.links.map(({ label, href }) => (
              <TextLink
                key={href}
                href={href}
                label={`${item.name} ${label.toLowerCase()}`}
                arrow
              >
                {label}
              </TextLink>
            ))}
          </p>
        )}
      </header>

      <div className="my-8 space-y-6">
        {item.screenshots.map(({ src, alt, caption, height }, index) => (
          <figure key={src}>
            <Image
              src={src}
              alt={alt}
              width={SCREENSHOT_WIDTH}
              height={height}
              sizes="(min-width: 48rem) 41rem, 92vw"
              loading={index === 0 ? "eager" : "lazy"}
              className="h-auto w-full rounded-lg border border-border"
            />
            <figcaption className="mt-2 text-sm">{caption}</figcaption>
          </figure>
        ))}
        {item.code && <ProjectCode {...item.code} />}
      </div>

      <dl className="border-b border-border">
        <Row label="Problem">
          <p>{item.problem}</p>
        </Row>
        {item.motivation && (
          <Row label="Motivation">
            <p>{item.motivation}</p>
          </Row>
        )}
        <Row label="Approach">
          <p>{item.approach}</p>
        </Row>
        <Row label={item.headings?.architecture ?? "Architecture"}>
          <p>{item.architecture}</p>
          <p>Built with {item.stack.join(", ")}.</p>
          {item.flow && <ProjectFlow {...item.flow} />}
        </Row>
        <Row label="My part">
          {item.myPart.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </Row>
        <Row label="AI’s part">
          <p>{item.aiPart}</p>
        </Row>
        <Row label={item.headings?.results ?? "Results"}>
          <Facts items={item.results} />
        </Row>
        <Row label="Limits">
          <Facts items={item.limits} />
        </Row>
        {item.futureResearch && (
          <Row label="Future research">
            <Facts items={item.futureResearch} />
          </Row>
        )}
      </dl>
    </article>
  );
}
