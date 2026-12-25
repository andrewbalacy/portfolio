interface TextLinkProps {
  href: string;
  children: React.ReactNode;
  /** Full accessible name, for links whose visible text repeats on the page. */
  label?: string;
}

/** Underlined link to another site or a file. Opens in a new tab. */
export default function TextLink({ href, children, label }: TextLinkProps) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${label ?? children}, opens in a new tab`}
      className="focus-ring inline-block py-1.5 text-foreground underline decoration-subtle underline-offset-4 transition-colors hover:decoration-foreground"
    >
      {children}
    </a>
  );
}
