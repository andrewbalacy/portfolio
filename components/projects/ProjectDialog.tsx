"use client";

import { useEffect, useRef } from "react";
import { useRouter } from "next/navigation";

interface ProjectDialogProps {
  titleId: string;
  children: React.ReactNode;
}

/**
 * Centered modal for a project opened from the homepage. The native dialog handles
 * focus, Escape and the inert page behind it. Closing goes back in history, so
 * the Back button and the close button do the same thing.
 */
export default function ProjectDialog({ titleId, children }: ProjectDialogProps) {
  const ref = useRef<HTMLDialogElement>(null);
  const router = useRouter();

  useEffect(() => {
    const dialog = ref.current;
    if (dialog && !dialog.open) dialog.showModal();
  }, []);

  const close = () => ref.current?.close();

  return (
    <dialog
      ref={ref}
      aria-labelledby={titleId}
      onClose={() => router.back()}
      onClick={(event) => {
        if (event.target === event.currentTarget) close();
      }}
      className="project-dialog fixed inset-0 m-auto h-fit max-h-modal w-[calc(100%-2rem)] max-w-modal overflow-y-auto overscroll-contain rounded-2xl border border-border bg-background text-foreground"
    >
      {/* Zero-height sticky row, so Close stays in reach without covering a line. */}
      <div className="sticky top-6 z-10 flex h-0 justify-end pr-4 sm:pr-8">
        <button
          type="button"
          onClick={close}
          className="focus-ring h-10 rounded-full border border-border bg-background px-4 text-sm text-foreground transition-colors hover:border-foreground"
        >
          Close
        </button>
      </div>
      <div className="px-6 py-8 sm:px-10 sm:py-10">{children}</div>
    </dialog>
  );
}
