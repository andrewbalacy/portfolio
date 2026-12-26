import type { Metadata, ResolvingMetadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import ProjectDetail from "@/components/projects/ProjectDetail";
import ThemeToggle from "@/components/shared/ThemeToggle";
import { findWork, WORK } from "@/lib/work";

interface Props {
  params: Promise<{ slug: string }>;
}

export const dynamicParams = false;

export function generateStaticParams() {
  return WORK.map(({ slug }) => ({ slug }));
}

export async function generateMetadata(
  { params }: Props,
  parent: ResolvingMetadata,
): Promise<Metadata> {
  const item = findWork((await params).slug) ?? notFound();
  // Setting openGraph here replaces the site's, so its preview image is passed on.
  const images = (await parent).openGraph?.images;
  return {
    title: item.name,
    description: item.summary,
    alternates: { canonical: `/work/${item.slug}` },
    openGraph: { title: item.name, description: item.summary, images },
  };
}

/** Reached by direct link, refresh or without JavaScript. */
export default async function WorkPage({ params }: Props) {
  const item = findWork((await params).slug) ?? notFound();

  return (
    <main className="mx-auto max-w-2xl px-6 py-10 sm:px-10 sm:py-16">
      <div className="mb-10 flex items-center justify-between">
        <Link
          href="/"
          className="focus-ring py-1.5 text-muted transition-colors hover:text-foreground"
        >
          Andrew Balacy
        </Link>
        <ThemeToggle />
      </div>
      <ProjectDetail item={item} titleId="project-title" />
    </main>
  );
}
