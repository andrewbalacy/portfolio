import Image from "next/image";
import ProjectHoverCard from "@/components/projects/ProjectHoverCard";
import ProjectIcon from "@/components/projects/ProjectIcon";
import TextLink from "@/components/shared/TextLink";
import ThemeToggle from "@/components/shared/ThemeToggle";
import { INTRO, PRINTR_LABS_HREF } from "@/lib/site";
import { CURRENT_WORK } from "@/lib/work";
import ContactLinks from "./ContactLinks";

export default function Intro() {
  return (
    <header>
      <div className="flex items-center gap-4">
        <Image
          src="/profile/andrew-balacy.webp"
          alt="Andrew Balacy"
          width={48}
          height={48}
          unoptimized
          loading="eager"
          className="size-12 shrink-0 rounded-full ring-1 ring-subtle/70"
        />
        <div className="mr-auto">
          <h1 className="text-name font-semibold tracking-heading text-foreground">
            Andrew Balacy
          </h1>
          <ContactLinks />
        </div>
        <ThemeToggle />
      </div>

      <p className="mt-5 text-pretty text-foreground">
        {INTRO}
      </p>
      <div className="mt-5">
        <ProjectHoverCard
          href={`/work/${CURRENT_WORK.slug}`}
          label={
            <>
              <span aria-hidden="true" className="size-1.5 rounded-full bg-active" />
              <span>
                Currently building{" "}
                <span className="font-medium underline decoration-status-foreground/50 underline-offset-4">
                  {CURRENT_WORK.name}
                </span>
              </span>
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
      </div>
    </header>
  );
}
