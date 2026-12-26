interface TooltipProps {
  children: React.ReactNode;
  /** Places the tooltip and sets any extra state that shows it. */
  className: string;
}

/**
 * Floats over the page while the parent, which needs `group relative`, is
 * hovered or has keyboard focus. The parent carries the accessible name.
 */
export default function Tooltip({ children, className }: TooltipProps) {
  return (
    <span
      aria-hidden="true"
      className={`pointer-events-none absolute left-1/2 z-10 -translate-x-1/2 rounded-md border border-border bg-surface px-2 py-0.5 text-xs text-foreground opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100 ${className}`}
    >
      {children}
    </span>
  );
}
