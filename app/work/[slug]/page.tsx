import type { Metadata } from "next";
import { notFound } from "next/navigation";
import CaseStudy from "@/components/work/CaseStudy";
import { WORK } from "@/lib/work";

interface Props {
  params: Promise<{ slug: string }>;
}

export const dynamicParams = false;

export function generateStaticParams() {
  return WORK.map(({ slug }) => ({ slug }));
}

async function getItem(params: Props["params"]) {
  const { slug } = await params;
  return WORK.find((item) => item.slug === slug) ?? notFound();
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const item = await getItem(params);
  return {
    title: item.name,
    description: item.summary,
    alternates: { canonical: `/work/${item.slug}` },
    openGraph: { title: item.name, description: item.summary },
  };
}

export default async function WorkPage({ params }: Props) {
  return (
    <main id="main">
      <CaseStudy item={await getItem(params)} />
    </main>
  );
}
