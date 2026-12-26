import { linkProps } from "@/lib/links";

interface TextLinkProps {
  href: string;
  children: React.ReactNode;
  /** Full accessible name, for links whose visible text repeats on the page. */
  label?: string;
}

/** Underlined link inside text. */
export default function TextLink({ href, children, label }: TextLinkProps) {
  return (
    <a
      {...linkProps(href, label ?? String(children))}
      className="focus-ring inline-block py-1.5 text-foreground underline decoration-subtle underline-offset-4 transition-colors hover:decoration-foreground"
    >
      {children}
    </a>
  );
}
