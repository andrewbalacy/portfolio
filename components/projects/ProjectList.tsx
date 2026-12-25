import Link from "next/link";
import { WORK } from "@/lib/work";
import ProjectIcon from "./ProjectIcon";

/** Links open the detail view in place. Without JavaScript they open the full page. */
export default function ProjectList() {
  return (
    <ul className="-mx-3 -mt-3">
      {WORK.map(({ slug, name, tagline, stage }) => (
        <li key={slug}>
          <Link
            href={`/work/${slug}`}
            scroll={false}
            className="focus-ring group flex items-center gap-4 rounded-xl p-3 transition-colors hover:bg-surface"
          >
            <ProjectIcon id={slug} />
            <span className="min-w-0 flex-1">
              <span className="block font-medium text-foreground">{name}</span>
              <span className="block text-sm text-muted">{tagline}</span>
            </span>
            <span className="hidden text-sm text-muted sm:block">{stage}</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
