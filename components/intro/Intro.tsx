import TextLink from "@/components/shared/TextLink";
import {
  GITHUB_HREF,
  LINKEDIN_HREF,
  PRINTR_LABS_HREF,
  RESUME_HREF,
} from "@/lib/site";

export default function Intro() {
  return (
    <header className="sm:pl-36">
      <h1 className="text-3xl font-semibold tracking-heading text-foreground">
        Andrew Balacy
      </h1>
      <p className="mt-2 flex items-center gap-2.5 text-muted">
        <span aria-hidden="true" className="size-1.5 rounded-full bg-foreground" />
        <span>
          Currently building{" "}
          <TextLink href={PRINTR_LABS_HREF}>printr labs.</TextLink>
        </span>
      </p>

      <div className="mt-8 space-y-4 text-pretty leading-relaxed text-muted">
        <p className="text-foreground">
          I’m a founder, medical assistant and health informatics graduate
          student interested in applied AI.
        </p>
        <p>
          I spend my clinic days close to workflows that could run better. When
          I find a problem worth solving, I learn the technology it needs and
          build a working version, usually with Claude Code. I set the
          requirements, test the result and decide what ships.
        </p>
      </div>

      <p className="mt-6 flex flex-wrap gap-x-6">
        <TextLink href={RESUME_HREF} label="Resume, PDF">
          Resume
        </TextLink>
        <TextLink href={GITHUB_HREF}>GitHub</TextLink>
        <TextLink href={LINKEDIN_HREF}>LinkedIn</TextLink>
      </p>
    </header>
  );
}
