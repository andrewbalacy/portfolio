import Link from "next/link";
import { RESUME_HREF } from "@/lib/site";

const LINK =
  "focus-ring py-2 text-sm text-muted transition-colors hover:text-foreground";

export default function Navigation() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-border bg-background">
      <div className="container-portfolio flex h-14 items-center justify-between">
        <Link
          href="/"
          className="focus-ring py-2 text-sm font-medium tracking-heading text-foreground"
        >
          Andrew Balacy
        </Link>
        <nav aria-label="Primary" className="flex gap-4 sm:gap-8">
          <Link href="/#work" className={LINK}>
            Work
          </Link>
          <Link href="/#about" className={LINK}>
            About
          </Link>
          <a
            href={RESUME_HREF}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Resume, PDF, opens in a new tab"
            className={LINK}
          >
            Resume
          </a>
        </nav>
      </div>
    </header>
  );
}
