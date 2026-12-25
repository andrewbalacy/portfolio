"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";

/** Long enough to move the pointer from the name to the card. */
const CLOSE_DELAY = 150;

interface ProjectHoverCardProps {
  href: string;
  /** The project name and icon, which link to the detail panel. */
  label: React.ReactNode;
  /** The card's content. */
  children: React.ReactNode;
}

/**
 * Shows a preview card while its link is hovered or has keyboard focus. The card
 * follows the link in the page, so Tab moves into it. Escape closes it. Touch
 * skips the card, because a tap opens the project itself.
 */
export default function ProjectHoverCard({ href, label, children }: ProjectHoverCardProps) {
  const [open, setOpen] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  const show = () => {
    clearTimeout(timer.current);
    setOpen(true);
  };
  const hide = () => {
    clearTimeout(timer.current);
    setOpen(false);
  };

  useEffect(() => () => clearTimeout(timer.current), []);

  // On the document, so Escape also works when the card was opened by hovering.
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") hide();
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <span
      className="sm:relative"
      onPointerEnter={(event) => event.pointerType === "mouse" && show()}
      onPointerLeave={() => {
        clearTimeout(timer.current);
        timer.current = setTimeout(hide, CLOSE_DELAY);
      }}
      onFocus={(event) => event.target.matches(":focus-visible") && show()}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) hide();
      }}
    >
      <Link
        href={href}
        scroll={false}
        onClick={hide}
        className="focus-ring inline-flex items-center gap-1.5 py-1.5 text-foreground underline decoration-subtle underline-offset-4 transition-colors hover:decoration-foreground"
      >
        {label}
      </Link>
      {open && (
        <span className="hover-card absolute left-0 top-full z-10 block w-72 rounded-xl border border-border bg-surface p-4 shadow-lg">
          {children}
        </span>
      )}
    </span>
  );
}
