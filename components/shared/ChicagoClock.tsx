"use client";

import { useSyncExternalStore } from "react";
import { LOCATION } from "@/lib/site";

const formatter = new Intl.DateTimeFormat("en-US", {
  timeZone: "America/Chicago",
  hour: "numeric",
  minute: "2-digit",
});

/** For example “6:09pm”. */
function currentTime() {
  return formatter.format(new Date()).replace(/\s/g, "").toLowerCase();
}

/** Checks every second, but React only renders again when the minute changes. */
function subscribe(onChange: () => void) {
  const interval = setInterval(onChange, 1000);
  return () => clearInterval(interval);
}

/** The page is static, so the time appears once the browser takes over. */
export default function ChicagoClock() {
  const time = useSyncExternalStore(subscribe, currentTime, () => null);

  return (
    <p className="tabular-nums">
      {time && `${time} in `}
      {LOCATION}
    </p>
  );
}
