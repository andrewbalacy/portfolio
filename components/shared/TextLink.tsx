import Link from "next/link";

interface TextLinkProps {
  href: string;
  children: React.ReactNode;
  /** Full accessible name, for links whose visible text repeats on the page. */
  label?: string;
}

/** Underlined text link. External and file links open in a new tab. */
export default function TextLink({ href, children, label }: TextLinkProps) {
  const className =
    "focus-ring inline-block py-1.5 text-sm text-foreground underline decoration-subtle underline-offset-4 transition-colors hover:decoration-foreground";

  if (href.startsWith("/") && !href.endsWith(".pdf")) {
    return (
      <Link href={href} aria-label={label} className={className}>
        {children}
      </Link>
    );
  }
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label && `${label}, opens in a new tab`}
      className={className}
    >
      {children}
    </a>
  );
}
