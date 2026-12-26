"use client";

import { useEffect, useRef, useState } from "react";
import type { CompanionId } from "@/lib/companions";

/** Matches the play animations in styles/companions.css. */
const PLAY_DURATION = 700;

interface CompanionProps {
  id: CompanionId;
  name: string;
}

/**
 * A pixel-art dog that blinks, reacts to hover or focus, and plays when
 * pressed. CSS picks the frame from the button's state.
 */
export default function Companion({ id, name }: CompanionProps) {
  const [playing, setPlaying] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => () => clearTimeout(timer.current), []);

  const play = () => {
    if (playing) return;
    setPlaying(true);
    timer.current = setTimeout(() => setPlaying(false), PLAY_DURATION);
  };

  return (
    <button
      type="button"
      onClick={play}
      aria-label={`Play with ${name}`}
      data-playing={playing || undefined}
      className={`companion companion-${id} focus-ring group relative cursor-pointer`}
    >
      <span aria-hidden="true" className="companion-sprite block" />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-full left-1/2 z-10 mb-1.5 -translate-x-1/2 rounded-md border border-border bg-surface px-2 py-0.5 text-xs text-foreground opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100 group-data-playing:opacity-100"
      >
        {name}
      </span>
    </button>
  );
}
