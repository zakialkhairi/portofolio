"use client";

import { CloudRain, Eraser, Leaf, Minus, Plus, Power, Snowflake } from "lucide-react";
import Image from "next/image";
import { useCallback, useEffect, useId, useLayoutEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { useWeather } from "@/components/weather/weather-provider";
import { WEATHER_MACHINE_IMAGE } from "@/data/media";
import {
  formatWeatherSpeed,
  WEATHER_MODE_META,
  WEATHER_SPEEDS,
  type WeatherMode,
} from "@/lib/weather";

const MODE_OPTIONS = [
  { id: "off", label: "Off", Icon: Power },
  { id: "rain", label: "Rain", Icon: CloudRain },
  { id: "snow", label: "Snow", Icon: Snowflake },
  { id: "autumn", label: "Autumn", Icon: Leaf },
] as const satisfies ReadonlyArray<{ id: WeatherMode; label: string; Icon: typeof Power }>;

type PopoverCoords = { top: number; right: number };

export function WeatherMachineToggle() {
  const {
    mode,
    speed,
    reducedMotion,
    reducedMotionAttempted,
    popoverOpen,
    setPopoverOpen,
    setMode,
    stepSpeed,
    wipeClear,
  } = useWeather();

  const popoverId = useId();
  const triggerRef = useRef<HTMLButtonElement>(null);
  const popoverRef = useRef<HTMLDivElement>(null);
  const activeOptionRef = useRef<HTMLButtonElement>(null);
  const openedByKeyboardRef = useRef(false);
  const [coords, setCoords] = useState<PopoverCoords | null>(null);

  const isActive = mode !== "off";
  const minSpeed = WEATHER_SPEEDS[0];
  const maxSpeed = WEATHER_SPEEDS[WEATHER_SPEEDS.length - 1];

  const updateCoords = useCallback(() => {
    const button = triggerRef.current;
    if (!button) return;
    const rect = button.getBoundingClientRect();
    const right = Math.max(12, Math.round(window.innerWidth - rect.right));
    const top = Math.round(rect.bottom + 8);
    setCoords({ top, right });
  }, []);

  useLayoutEffect(() => {
    if (!popoverOpen) return;
    updateCoords();
  }, [popoverOpen, updateCoords]);

  useEffect(() => {
    if (!popoverOpen) return;

    // Move focus into the popover only when opened via keyboard so mouse clicks stay ring-free.
    if (openedByKeyboardRef.current) {
      openedByKeyboardRef.current = false;
      requestAnimationFrame(() => activeOptionRef.current?.focus());
    }

    function onPointerDown(event: PointerEvent) {
      const target = event.target as Node | null;
      if (!target) return;
      if (triggerRef.current?.contains(target)) return;
      if (popoverRef.current?.contains(target)) return;
      setPopoverOpen(false);
    }

    function onKeyDown(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      // Let an open modal dialog (File Explorer or Cmd+K) handle its own Escape first.
      if (document.querySelector("dialog[open]")) return;
      event.preventDefault();
      event.stopPropagation();
      setPopoverOpen(false);
      triggerRef.current?.focus();
    }

    window.addEventListener("pointerdown", onPointerDown, true);
    window.addEventListener("keydown", onKeyDown, true);
    window.addEventListener("resize", updateCoords, { passive: true });
    window.addEventListener("scroll", updateCoords, { passive: true });
    return () => {
      window.removeEventListener("pointerdown", onPointerDown, true);
      window.removeEventListener("keydown", onKeyDown, true);
      window.removeEventListener("resize", updateCoords);
      window.removeEventListener("scroll", updateCoords);
    };
  }, [popoverOpen, setPopoverOpen, updateCoords]);

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        onClick={(event) => {
          openedByKeyboardRef.current = event.detail === 0;
          setPopoverOpen(!popoverOpen);
        }}
        aria-haspopup="dialog"
        aria-expanded={popoverOpen}
        aria-controls={popoverOpen ? popoverId : undefined}
        aria-label={`Weather Machine, ${WEATHER_MODE_META[mode].label.toLowerCase()}`}
        title="Weather Machine"
        className={`icon-btn relative ${isActive || popoverOpen ? "bg-surface-elevated text-fg" : ""}`}
      >
        <Image
          src={WEATHER_MACHINE_IMAGE}
          alt=""
          width={20}
          height={20}
          unoptimized
          aria-hidden="true"
          className={`size-5 shrink-0 select-none [image-rendering:pixelated] brightness-115 contrast-105 light:brightness-95 light:contrast-110 ${isActive ? "weather-orb-active" : ""}`}
        />
        {isActive && (
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-1 right-1 size-1.5 rounded-full bg-status ring-2 ring-bg"
          />
        )}
      </button>

      {/* Portal out of the sticky header so backdrop-blur works and z-50 sits above the z-40 canvas. */}
      {popoverOpen &&
        coords &&
        createPortal(
          <div
            ref={popoverRef}
            id={popoverId}
            role="dialog"
            aria-label="Weather Machine controls"
            style={{ top: coords.top, right: coords.right }}
            className="weather-popover fixed z-50 w-52 max-w-[calc(100vw-1.5rem)] rounded-lg border border-edge-strong bg-window/95 p-2 text-fg shadow-[0_12px_32px_rgba(0,0,0,0.45)] backdrop-blur-md light:shadow-[0_10px_28px_rgba(9,9,11,0.12)]"
          >
            <div className="flex items-center justify-between gap-2 border-b border-edge px-1 pb-1.5">
              <span className="text-xs font-medium text-fg">Weather Machine</span>
              <span
                className={`font-mono text-[0.6875rem] tracking-[-0.02em] tabular-nums ${isActive ? "text-status" : "text-fg-subtle"}`}
              >
                {WEATHER_MODE_META[mode].badge}
              </span>
            </div>

            <div role="group" aria-label="Weather mode" className="mt-1.5 grid grid-cols-2 gap-1">
              {MODE_OPTIONS.map(({ id, label, Icon }) => {
                const selected = mode === id;
                return (
                  <button
                    key={id}
                    ref={selected ? activeOptionRef : undefined}
                    type="button"
                    aria-pressed={selected}
                    onClick={() => setMode(id)}
                    className={`tap flex h-8 items-center gap-1.5 rounded-md border px-2 text-xs font-medium transition-colors duration-150 ${
                      selected
                        ? "border-edge-strong bg-surface-elevated text-fg"
                        : "border-transparent text-fg-muted hover:bg-surface hover:text-fg active:bg-surface-elevated"
                    }`}
                  >
                    <Icon aria-hidden="true" className="size-3.5 shrink-0" strokeWidth={1.75} />
                    <span>{label}</span>
                  </button>
                );
              })}
            </div>

            {(reducedMotion || reducedMotionAttempted) && (
              <p
                role="status"
                className="mt-2 rounded-md border border-edge bg-surface px-2 py-1.5 text-[0.75rem] leading-4 text-fg-muted"
              >
                Reduced motion is active on your device. Weather effects stay paused.
              </p>
            )}

            {isActive && (
              <div className="mt-2 space-y-1.5 border-t border-edge pt-2">
                <div className="flex items-center justify-between gap-2 px-1">
                  <span className="text-xs text-fg-subtle">Speed</span>
                  <div
                    role="group"
                    aria-label="Weather speed"
                    className="inline-flex items-center overflow-hidden rounded-md border border-edge-strong bg-surface"
                  >
                    <button
                      type="button"
                      onClick={() => stepSpeed(-1)}
                      disabled={speed <= minSpeed}
                      aria-label="Decrease weather speed"
                      className="tap inline-flex size-7 items-center justify-center text-fg-muted transition-colors duration-150 hover:bg-surface-elevated hover:text-fg disabled:opacity-40"
                    >
                      <Minus aria-hidden="true" className="size-3" strokeWidth={1.75} />
                    </button>
                    <span className="min-w-[2.5rem] text-center font-mono text-xs text-fg tabular-nums">
                      {formatWeatherSpeed(speed)}
                    </span>
                    <button
                      type="button"
                      onClick={() => stepSpeed(1)}
                      disabled={speed >= maxSpeed}
                      aria-label="Increase weather speed"
                      className="tap inline-flex size-7 items-center justify-center text-fg-muted transition-colors duration-150 hover:bg-surface-elevated hover:text-fg disabled:opacity-40"
                    >
                      <Plus aria-hidden="true" className="size-3" strokeWidth={1.75} />
                    </button>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={wipeClear}
                  className="tap flex h-8 w-full items-center justify-center gap-1.5 rounded-md border border-edge-strong bg-surface px-2.5 text-xs font-medium text-fg-secondary transition-colors duration-150 hover:bg-surface-elevated hover:text-fg active:bg-surface"
                >
                  <Eraser aria-hidden="true" className="size-3.5 shrink-0" strokeWidth={1.75} />
                  <span>Wipe Clear</span>
                </button>
              </div>
            )}
          </div>,
          document.body,
        )}
    </>
  );
}
