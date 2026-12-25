import Image from "next/image";
import TextLink from "@/components/shared/TextLink";
import ThemeToggle from "@/components/shared/ThemeToggle";
import {
  EMAIL_HREF,
  GITHUB_HREF,
  LINKEDIN_HREF,
  PRINTR_LABS_HREF,
  RESUME_HREF,
} from "@/lib/site";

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
        I’m a medical assistant and graduate student in health informatics. I
        enjoy building software, exploring applied AI, and solving problems
        I’ve encountered firsthand.
      </p>
      <p className="mt-4 flex items-center gap-2.5 text-muted">
        <span aria-hidden="true" className="size-1.5 rounded-full bg-foreground" />
        <span>
          Currently building{" "}
          <TextLink href={PRINTR_LABS_HREF}>printr labs.</TextLink>
        </span>
      </p>

      <p className="mt-6 flex flex-wrap gap-x-6">
        <TextLink href={EMAIL_HREF}>Email</TextLink>
        <TextLink href={GITHUB_HREF}>GitHub</TextLink>
        <TextLink href={LINKEDIN_HREF}>LinkedIn</TextLink>
        <TextLink href={RESUME_HREF} label="Resume, PDF">
          Resume
        </TextLink>
      </p>
    </header>
  );
}
