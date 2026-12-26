import Image from "next/image";
import type { ProjectId } from "@/lib/work";

const TILE = "grid size-10 shrink-0 place-items-center overflow-hidden rounded-[9px]";

/** Each project's own logo, in its own colors, which stay fixed across themes. */
export default function ProjectIcon({ id }: { id: ProjectId }) {
  switch (id) {
    case "printr-labs":
      return (
        <svg aria-hidden="true" viewBox="0 0 100 100" className={TILE}>
          <rect width="100" height="100" fill="#c4b5fd" />
          <path
            transform="translate(22 22) scale(.56)"
            d="M0 100V42A42 42 0 0 1 42 0H61A34 34 0 0 1 61 68H54V78H100A22 22 0 0 1 78 100H36V47H61A12.5 12.5 0 0 0 61 22H42A20 20 0 0 0 22 42V100Z"
          />
        </svg>
      );
    case "glacier":
    case "advisor-brief":
    case "slate":
      return (
        <Image
          src={`/projects/${id}/icon.webp`}
          alt=""
          width={40}
          height={40}
          unoptimized
          className={TILE}
        />
      );
    default:
      return (
        <Image
          src={`/projects/${id}/icon.svg`}
          alt=""
          width={40}
          height={40}
          unoptimized
          className={TILE}
        />
      );
  }
}
