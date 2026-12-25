import Image from "next/image";
import type { ProjectId } from "@/lib/work";

const TILE = "grid shrink-0 place-items-center overflow-hidden";

const SIZES = {
  base: "size-11 rounded-[10px]",
  /** Sits beside an entry in the experience list. */
  small: "size-7.5 rounded-[7px]",
  /** Sits beside a project name inside a line of text. */
  inline: "size-5 rounded-[4.5px]",
};

interface ProjectIconProps {
  id: ProjectId;
  size?: keyof typeof SIZES;
}

/** Each project's own logo, in its own colors, which stay fixed across themes. */
export default function ProjectIcon({ id, size = "base" }: ProjectIconProps) {
  const tile = `${TILE} ${SIZES[size]}`;

  switch (id) {
    case "printr-labs":
      return (
        <svg aria-hidden="true" viewBox="0 0 100 100" className={tile}>
          <rect width="100" height="100" fill="#c4b5fd" />
          <path
            transform="translate(22 22) scale(.56)"
            d="M0 100V42A42 42 0 0 1 42 0H61A34 34 0 0 1 61 68H54V78H100A22 22 0 0 1 78 100H36V47H61A12.5 12.5 0 0 0 61 22H42A20 20 0 0 0 22 42V100Z"
          />
        </svg>
      );
    case "slate":
      return (
        <span
          aria-hidden="true"
          className={`${tile} border border-border bg-black pb-1 text-2xl font-bold leading-none tracking-tight text-white`}
        >
          s.
        </span>
      );
    default:
      return (
        <Image
          src={`/projects/${id}/icon.svg`}
          alt=""
          width={44}
          height={44}
          unoptimized
          className={tile}
        />
      );
  }
}
