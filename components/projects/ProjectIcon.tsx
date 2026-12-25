import Image from "next/image";
import type { ProjectId } from "@/lib/work";

const TILE =
  "grid size-11 shrink-0 place-items-center overflow-hidden rounded-[10px]";

/**
 * Each project's own logo, in its own colors, which stay fixed across themes.
 * Advisor Brief has no logo, so its mark is drawn here.
 */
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
    case "advisor-brief":
      // A brief: two talking points inside a speech bubble.
      return (
        <span className={`${TILE} border border-border bg-surface text-foreground`}>
          <svg
            aria-hidden="true"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinejoin="round"
          >
            <path d="M4 3.5h16v13h-8L8 20.5v-4H4z" />
            <path d="M8 8h8M8 12h5" />
          </svg>
        </span>
      );
    case "orthointake":
      return (
        <svg aria-hidden="true" viewBox="0 0 44 44" className={TILE}>
          <rect width="44" height="44" fill="#1b5faa" />
          <path d="M22 13v18M13 22h18" stroke="#fff" strokeWidth="3" strokeLinecap="round" />
        </svg>
      );
    case "glacier":
      return (
        <Image
          src="/projects/glacier/icon.webp"
          alt=""
          width={44}
          height={44}
          unoptimized
          className={TILE}
        />
      );
    case "slate":
      return (
        <span
          aria-hidden="true"
          className={`${TILE} border border-border bg-black pb-1 text-2xl font-bold leading-none tracking-tight text-white`}
        >
          s.
        </span>
      );
  }
}
