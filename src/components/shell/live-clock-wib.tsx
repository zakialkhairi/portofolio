"use client";

import { useSyncExternalStore } from "react";
import { describeWibOffset, formatWib } from "@/lib/wib";

function subscribe(onTick: () => void) {
  const id = setInterval(onTick, 1000);
  return () => clearInterval(id);
}

// The snapshot changes once a minute, so the other ticks do not render.
const getMinute = () => Math.floor(Date.now() / 60_000);

// The server and the hydration pass both render this, so the markup always matches.
const getServerMinute = () => null;

export function LiveClockWib() {
  const minute = useSyncExternalStore<number | null>(subscribe, getMinute, getServerMinute);

  return (
    <span className="flex flex-wrap items-baseline gap-x-2.5">
      <span className="font-mono text-[0.8125rem] tabular-nums">
        {minute === null ? "--:--" : formatWib(minute * 60)} WIB
      </span>
      <span className="text-[0.8125rem] text-fg-subtle">
        {minute === null ? "UTC+7" : describeWibOffset(new Date(minute * 60_000).getTimezoneOffset())}
      </span>
    </span>
  );
}
