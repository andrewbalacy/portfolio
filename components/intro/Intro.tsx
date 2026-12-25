import Image from "next/image";
import ProjectHoverCard from "@/components/projects/ProjectHoverCard";
import ProjectIcon from "@/components/projects/ProjectIcon";
import TextLink from "@/components/shared/TextLink";
import ThemeToggle from "@/components/shared/ThemeToggle";
import { CONTACT_LINKS, INTRO, PRINTR_LABS_HREF } from "@/lib/site";
import { CURRENT_WORK } from "@/lib/work";

export default function Intro() {
  return (
    <header className="sm:pl-36">
      <div className="flex items-center gap-4">
        {/* Sits in the margin on wider screens, so the name keeps the column edge. */}
        <Image
          src="/profile/andrew-balacy.webp"
          alt="Andrew Balacy"
          width={56}
          height={56}
          unoptimized
          loading="eager"
          className="size-14 shrink-0 rounded-full ring-1 ring-subtle/70 sm:-ml-18"
        />
        <h1 className="mr-auto text-2xl font-semibold tracking-heading text-foreground">
          Andrew Balacy
        </h1>
        <ThemeToggle />
      </div>

      <p className="mt-5 text-pretty leading-relaxed text-foreground">
        {INTRO}
      </p>
      {/* Anchors the hover card on narrow screens, where the name sits too far right. */}
      <p className="relative mt-4 flex items-center gap-2.5 text-muted">
        <span aria-hidden="true" className="size-1.5 rounded-full bg-active" />
        <span>Currently building</span>
        <ProjectHoverCard
          href={`/work/${CURRENT_WORK.slug}`}
          label={
            <>
              <ProjectIcon id={CURRENT_WORK.slug} size="inline" />
              {CURRENT_WORK.name}
            </>
          }
        >
          <span className="flex items-center gap-3">
            <ProjectIcon id={CURRENT_WORK.slug} />
            <span className="font-medium text-foreground">{CURRENT_WORK.name}</span>
          </span>
          <span className="mt-3 block text-sm leading-relaxed">
            {CURRENT_WORK.summary}
          </span>
          <span className="mt-1.5 block text-sm">
            <TextLink href={PRINTR_LABS_HREF}>
              {new URL(PRINTR_LABS_HREF).host}
            </TextLink>
          </span>
        </ProjectHoverCard>
      </p>

      <p className="mt-6 flex flex-wrap gap-x-6">
        {CONTACT_LINKS.map(({ label, href }) => (
          <TextLink key={label} href={href}>
            {label}
          </TextLink>
        ))}
      </p>
    </header>
  );
}
