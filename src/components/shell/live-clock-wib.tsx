"use client";

import { useSyncExternalStore } from "react";
import { describeWibOffset, formatWib } from "@/lib/wib";

function subscribe(onTick: () => void) {
  // Twice a second so a late timer never skips a displayed second.
  const id = setInterval(onTick, 500);
  return () => clearInterval(id);
}

const getSecond = () => Math.floor(Date.now() / 1000);

// The server and the hydration pass both render this, so the markup always matches.
const getServerSecond = () => null;

export function LiveClockWib() {
  const second = useSyncExternalStore<number | null>(subscribe, getSecond, getServerSecond);

  return (
    <span className="flex flex-wrap gap-x-3 font-mono text-sm tabular-nums">
      <span className="text-fg">{second === null ? "--:--:--" : formatWib(second)} WIB</span>
      <span className="text-fg-subtle">
        {second === null ? "UTC+7" : describeWibOffset(new Date(second * 1000).getTimezoneOffset())}
      </span>
    </span>
  );
}
