import Image from "next/image";
import ProjectIcon from "@/components/projects/ProjectIcon";
import type { OrganizationId } from "@/lib/background";

/**
 * Each organization's own logo on a matching tile. Logos with a colored
 * background fill the tile. The others are transparent and sit on the tile color.
 * Smaller than a project icon, so the projects stay the focus.
 */
export default function OrganizationIcon({ id }: { id: OrganizationId }) {
  if (id === "printr-labs") return <ProjectIcon id={id} size="small" />;

  return (
    <Image
      src={`/organizations/${id}.webp`}
      alt=""
      width={30}
      height={30}
      unoptimized
      className="size-7.5 rounded-[7px] bg-tile ring-1 ring-border"
    />
  );
}
