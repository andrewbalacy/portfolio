import { notFound } from "next/navigation";
import ProjectDetail from "@/components/projects/ProjectDetail";
import ProjectDialog from "@/components/projects/ProjectDialog";
import { findWork, WORK } from "@/lib/work";

/** Prerendered so a project opens without waiting on the server. */
export function generateStaticParams() {
  return WORK.map(({ slug }) => ({ slug }));
}

const TITLE_ID = "project-dialog-title";

export default async function WorkDialog({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const item = findWork((await params).slug) ?? notFound();

  return (
    <ProjectDialog titleId={TITLE_ID}>
      <ProjectDetail item={item} titleId={TITLE_ID} />
    </ProjectDialog>
  );
}
