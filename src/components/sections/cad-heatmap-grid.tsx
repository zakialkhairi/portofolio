"use client";

import { type KeyboardEvent, type PointerEvent, useEffect, useRef, useState } from "react";
import { type Day, type Level, WEEKS } from "@/lib/contributions";

const PITCH = 13;
const CELL = 11;
const LEFT = 28;
const TOP = 34;
const WIDTH = LEFT + WEEKS * PITCH;
const HEIGHT = TOP + 7 * PITCH;

const LEVELS: Level[] = [0, 1, 2, 3, 4];
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

const KEY_STEPS: Record<string, number> = {
  ArrowLeft: -7,
  ArrowRight: 7,
  ArrowUp: -1,
  ArrowDown: 1,
  Home: -Infinity,
  End: Infinity,
};

/** The tile is one cell pitch wide, so every cell gets the same pencil strokes. */
const HATCHES: Record<Level, { path: string; className: string; width: number }> = {
  0: { path: "M5 5.5H6", className: "stroke-edge-interactive", width: 1 },
  1: { path: "M0 6L6 0M5 11L11 5", className: "stroke-fg-subtle", width: 0.75 },
  2: { path: "M0 4L4 0M0 8L8 0M3 11L11 3M7 11L11 7", className: "stroke-fg-muted", width: 1 },
  3: {
    path: "M0 4L4 0M0 8L8 0M3 11L11 3M7 11L11 7M0 7L4 11M0 3L8 11M3 0L11 8M7 0L11 4",
    className: "stroke-fg-secondary",
    width: 1,
  },
  4: { path: "M0 1.5H11M0 4.2H11M0 6.9H11M0 9.6H11", className: "stroke-fg", width: 1.8 },
};

const cellClass = "stroke-edge [stroke-width:1]";

function describe({ date, count, level }: Day) {
  if (count === null) return `${date}: sample, LVL_${level}`;
  return `${date}: ${count} contribution${count === 1 ? "" : "s"}`;
}

function Legend() {
  return (
    <ul className="flex flex-wrap gap-x-4 gap-y-2">
      {LEVELS.map((level) => (
        <li key={level} className="cad-label flex items-center gap-1.5">
          <svg width={CELL + 1} height={CELL + 1} aria-hidden="true" className="overflow-visible">
            <rect width={CELL} height={CELL} fill={`url(#hatch-${level})`} className={cellClass} />
          </svg>
          LVL_{level}
        </li>
      ))}
    </ul>
  );
}

export function CadHeatmapGrid({ days }: { days: Day[] }) {
  const scroller = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState<number | null>(null);
  const last = days.length - 1;
  const selected = active ?? last;
  const week = Math.floor(selected / 7);

  // Narrow screens open on the most recent weeks.
  useEffect(() => {
    if (scroller.current) scroller.current.scrollLeft = scroller.current.scrollWidth;
  }, []);

  function onPointer(event: PointerEvent<SVGSVGElement>) {
    const index = (event.target as SVGElement).dataset.index;
    if (index !== undefined) setActive(Number(index));
  }

  function onKeyDown(event: KeyboardEvent) {
    const step = KEY_STEPS[event.key];
    if (step === undefined) return;
    event.preventDefault();

    const next = Math.min(last, Math.max(0, selected + step));
    setActive(next);
    const box = scroller.current;
    if (box) box.scrollLeft = LEFT + Math.floor(next / 7) * PITCH - box.clientWidth / 2;
  }

  return (
    <div className="gutter py-5">
      <div ref={scroller} className="-m-1 overflow-x-auto p-1 pb-3">
        <div
          role="slider"
          tabIndex={0}
          aria-label="Contribution day"
          aria-orientation="horizontal"
          aria-valuemin={0}
          aria-valuemax={last}
          aria-valuenow={selected}
          aria-valuetext={describe(days[selected])}
          onKeyDown={onKeyDown}
          onFocus={() => setActive(selected)}
          onBlur={() => setActive(null)}
          className="relative"
          style={{ width: WIDTH }}
        >
          <svg
            width={WIDTH}
            height={HEIGHT}
            aria-hidden="true"
            onPointerMove={onPointer}
            onPointerDown={onPointer}
            onPointerLeave={(event) => event.pointerType === "mouse" && setActive(null)}
          >
            <defs>
              {LEVELS.map((level) => {
                const { path, className, width } = HATCHES[level];
                return (
                  <pattern
                    key={level}
                    id={`hatch-${level}`}
                    width={PITCH}
                    height={PITCH}
                    patternUnits="userSpaceOnUse"
                  >
                    <path d={path} className={className} strokeWidth={width} fill="none" />
                  </pattern>
                );
              })}
            </defs>

            {["Mon", "Wed", "Fri"].map((label, index) => (
              <text
                key={label}
                x={0}
                y={TOP + (index * 2 + 1) * PITCH + 9}
                className="fill-fg-subtle font-mono text-[10px]"
              >
                {label}
              </text>
            ))}

            <g transform={`translate(${LEFT} ${TOP})`}>
              {days.map(({ date, level }, index) => {
                const column = Math.floor(index / 7);
                // A month label sits over the first full week of that month.
                const startsMonth = index % 7 === 0 && Number(date.slice(8)) <= 7;
                return (
                  <g key={date}>
                    {startsMonth && column < WEEKS - 1 && (
                      <text x={column * PITCH} y={-7} className="fill-fg-subtle font-mono text-[10px]">
                        {MONTHS[Number(date.slice(5, 7)) - 1]}
                      </text>
                    )}
                    <rect
                      data-index={index}
                      x={column * PITCH}
                      y={(index % 7) * PITCH}
                      width={CELL}
                      height={CELL}
                      fill={`url(#hatch-${level})`}
                      className={cellClass}
                    />
                  </g>
                );
              })}
              {active !== null && (
                <rect
                  x={week * PITCH}
                  y={(active % 7) * PITCH}
                  width={CELL}
                  height={CELL}
                  className="pointer-events-none fill-none stroke-fg [stroke-width:1.5]"
                />
              )}
            </g>
          </svg>

          {active !== null && (
            <span
              aria-hidden="true"
              className="pointer-events-none absolute rounded-sm border border-edge-interactive bg-surface-elevated px-2 py-1 font-mono text-xs whitespace-nowrap text-fg tabular-nums"
              style={{
                left: LEFT + week * PITCH,
                top: TOP + (active % 7) * PITCH - 6,
                // Slides from left-aligned to right-aligned, so it never leaves the matrix.
                transform: `translate(${(-week / (WEEKS - 1)) * 100}%, -100%)`,
              }}
            >
              {describe(days[active])}
            </span>
          )}
        </div>
      </div>
      <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
        <Legend />
        <span className="cad-label md:hidden">Scroll left for earlier weeks</span>
      </div>
    </div>
  );
}
