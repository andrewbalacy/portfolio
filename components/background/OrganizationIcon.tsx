import Image from "next/image";
import ProjectIcon from "@/components/projects/ProjectIcon";
import type { OrganizationId } from "@/lib/background";

const TILE = "size-7.5 shrink-0 rounded-[7px] ring-1 ring-border";

/** Official icons, each taken from the organization's own website. */
const LOGOS: Partial<Record<OrganizationId, string>> = {
  anthropic: "/organizations/anthropic.webp",
};

/** Shown for an organization without an official icon in LOGOS. */
const MONOGRAMS: Partial<Record<OrganizationId, string>> = {
  ibji: "IB",
  athletico: "A",
  clearbrook: "C",
  uic: "UIC",
};

/** Smaller than a project icon, so the projects stay the focus. */
export default function OrganizationIcon({ id }: { id: OrganizationId }) {
  if (id === "printr-labs") return <ProjectIcon id={id} size="small" />;

  const logo = LOGOS[id];
  if (logo) {
    return (
      <Image src={logo} alt="" width={30} height={30} unoptimized className={TILE} />
    );
  }

  return (
    <span
      aria-hidden="true"
      className={`${TILE} grid place-items-center bg-surface text-[0.625rem] font-semibold leading-none text-muted`}
    >
      {MONOGRAMS[id]}
    </span>
  );
}
