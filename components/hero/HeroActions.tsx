import { RESUME_HREF } from "@/lib/site";

const BUTTON =
  "focus-ring inline-flex h-11 items-center rounded-full px-6 text-sm font-medium transition-colors";

export default function HeroActions() {
  return (
    <div className="animate-fade-up mt-10 flex flex-wrap gap-4 [animation-delay:80ms]">
      <a
        href="#work"
        className={`${BUTTON} bg-foreground text-background hover:bg-white`}
      >
        View my work
      </a>
      <a
        href={RESUME_HREF}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Resume, PDF, opens in a new tab"
        className={`${BUTTON} border border-subtle text-foreground hover:border-foreground`}
      >
        Resume
      </a>
    </div>
  );
}
