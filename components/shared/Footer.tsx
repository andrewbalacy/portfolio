import { GITHUB_HREF, LINKEDIN_HREF, RESUME_HREF } from "@/lib/site";
import TextLink from "./TextLink";

export default function Footer() {
  return (
    <footer className="border-t border-border">
      <div className="container-portfolio flex flex-wrap items-center justify-between gap-x-8 gap-y-3 py-10">
        <p className="text-sm text-muted">Andrew Balacy, Chicago area</p>
        <div className="flex gap-6">
          <TextLink href={LINKEDIN_HREF} label="LinkedIn">
            LinkedIn
          </TextLink>
          <TextLink href={GITHUB_HREF} label="GitHub">
            GitHub
          </TextLink>
          <TextLink href={RESUME_HREF} label="Resume, PDF">
            Resume
          </TextLink>
        </div>
      </div>
    </footer>
  );
}
