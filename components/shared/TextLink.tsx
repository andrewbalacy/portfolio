import { ArrowUpRight } from "lucide-react";
import { linkProps } from "@/lib/links";

interface TextLinkProps {
  href: string;
  children: React.ReactNode;
  /** Full accessible name, for links whose visible text repeats on the page. */
  label?: string;
  /** Adds the arrow that marks a link out of the site, as on the Resume link. */
  arrow?: boolean;
}

/** Underlined link inside text. */
export default function TextLink({ href, children, label, arrow }: TextLinkProps) {
  return (
    <a
      {...linkProps(href, label ?? String(children))}
      className="focus-ring group/link inline-flex items-center gap-1 py-1.5 text-foreground"
    >
      <span className="underline decoration-subtle underline-offset-4 transition-colors group-hover/link:decoration-foreground">
        {children}
      </span>
      {arrow && (
        <ArrowUpRight
          aria-hidden="true"
          size={14}
          className="shrink-0 text-muted transition-colors group-hover/link:text-foreground"
        />
      )}
    </a>
  );
}
