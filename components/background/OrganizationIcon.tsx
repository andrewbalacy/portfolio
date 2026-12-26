import Image from "next/image";
import ProjectIcon from "@/components/projects/ProjectIcon";
import type { OrganizationId } from "@/lib/background";

/**
 * Each organization's own logo on a matching tile. Logos with a colored
 * background fill the tile. The others are transparent and sit on the tile color.
 * The tile matches a project icon, so all three lists line up.
 */
export default function OrganizationIcon({ id }: { id: OrganizationId }) {
  if (id === "printr-labs") return <ProjectIcon id={id} />;

  return (
    <Image
      src={`/organizations/${id}.webp`}
      alt=""
      width={40}
      height={40}
      unoptimized
      className="size-10 rounded-[9px] border border-border bg-tile"
    />
  );
}
