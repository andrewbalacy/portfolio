import type { ProjectId } from "@/lib/work";

/**
 * One monochrome set, drawn on a 24-unit grid. The printr labs. and
 * OrthoIntake marks are their own logos. The rest are original.
 */
const MARKS: Record<ProjectId, React.ReactNode> = {
  "printr-labs": (
    <path
      transform="translate(3 3) scale(.18)"
      fill="currentColor"
      stroke="none"
      d="M0 100V42A42 42 0 0 1 42 0H61A34 34 0 0 1 61 68H54V78H100A22 22 0 0 1 78 100H36V47H61A12.5 12.5 0 0 0 61 22H42A20 20 0 0 0 22 42V100Z"
    />
  ),
  // A brief: two talking points, then a question to ask.
  "advisor-brief": (
    <>
      <path d="M5 3.5h14v13h-6.5L8 20.5v-4H5z" />
      <path d="M8.5 8h7M8.5 12h4" />
    </>
  ),
  orthointake: <path strokeWidth="3" d="M12 4.5v15M4.5 12h15" />,
  // Most of an iceberg sits below the line.
  glacier: (
    <>
      <path d="M2.5 9.5h19" />
      <path d="M8.5 9.5 12.5 3l3 6.5" />
      <path d="M5.5 9.5 8 16l4.5 5 4-6 2-5.5" />
    </>
  ),
  // A day cut to the energy available.
  slate: <path strokeWidth="3" d="M4 6h16M4 12h11M4 18h5" />,
};

export default function ProjectIcon({ id }: { id: ProjectId }) {
  return (
    <span className="grid size-11 shrink-0 place-items-center rounded-lg border border-border bg-surface text-foreground transition-colors group-hover:border-foreground group-hover:bg-foreground group-hover:text-background">
      <svg
        aria-hidden="true"
        width="22"
        height="22"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      >
        {MARKS[id]}
      </svg>
    </span>
  );
}
