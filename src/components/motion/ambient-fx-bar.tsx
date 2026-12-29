"use client";

import { Minus, Plus } from "lucide-react";
import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { usePrefersReducedMotion } from "@/components/motion/motion-provider";
import type { FxMode } from "@/lib/particles";

const ParticleCanvas = dynamic(() => import("@/components/motion/particle-canvas"), { ssr: false });

const MODES = ["off", "snow", "rain", "sand"] as const;
const SPEEDS = [0.5, 1, 1.5, 2];
const PANEL_ID = "fx-panel";

const control =
  "btn justify-center bg-bg px-3 font-mono hover:bg-surface-hover active:bg-surface-elevated disabled:border-edge disabled:text-fg-subtle aria-pressed:border-transparent aria-pressed:bg-btn-primary-bg aria-pressed:text-btn-primary-fg aria-pressed:hover:bg-btn-primary-hover";

/** A 12ms tick on every link or button click while SFX is on. */
function useClickSound(enabled: boolean) {
  useEffect(() => {
    if (!enabled) return;
    const audio = new AudioContext();
    function tick(event: MouseEvent) {
      if (!(event.target as Element).closest("a, button")) return;
      const oscillator = audio.createOscillator();
      const gain = audio.createGain();
      oscillator.frequency.value = 1800;
      gain.gain.setValueAtTime(0.03, audio.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.0001, audio.currentTime + 0.012);
      oscillator.connect(gain).connect(audio.destination);
      oscillator.start();
      oscillator.stop(audio.currentTime + 0.012);
    }
    document.addEventListener("click", tick, true);
    return () => {
      document.removeEventListener("click", tick, true);
      void audio.close();
    };
  }, [enabled]);
}

export function AmbientFxBar() {
  const reduced = usePrefersReducedMotion();
  const [mode, setMode] = useState<"off" | FxMode>("off");
  const [speedIndex, setSpeedIndex] = useState(1);
  const [wipes, setWipes] = useState(0);
  const [sfx, setSfx] = useState(false);
  // A ref, so a speed change does not restart the canvas.
  const speed = useRef(1);
  useClickSound(sfx);

  // Sent by the command palette.
  useEffect(() => {
    const onMode = (event: Event) => setMode((event as CustomEvent<"off" | FxMode>).detail);
    window.addEventListener("fx-mode", onMode);
    return () => window.removeEventListener("fx-mode", onMode);
  }, []);

  const active = reduced ? "off" : mode;

  function changeSpeed(by: number) {
    const next = speedIndex + by;
    setSpeedIndex(next);
    speed.current = SPEEDS[next];
  }

  return (
    <aside aria-label="Ambient effects">
      {active !== "off" && <ParticleCanvas key={`${active}-${wipes}`} mode={active} speed={speed} />}

      <div className="fixed right-4 bottom-4 z-(--z-overlay) flex gap-2 print:hidden">
        {active !== "off" && (
          <button type="button" className={control} onClick={() => setMode("off")}>
            Stop FX
          </button>
        )}
        <button type="button" className={control} popoverTarget={PANEL_ID}>
          FX: {active.toUpperCase()}
        </button>
      </div>

      {/* Native popover: Escape, outside click and focus return come from the browser. */}
      <div
        id={PANEL_ID}
        role="region"
        popover="auto"
        aria-label="Ambient effect controls"
        className="fixed inset-auto right-4 bottom-18 m-0 max-w-[calc(100vw-2rem)] border border-edge bg-bg p-3 text-fg"
      >
        <div className="grid grid-cols-4 gap-2">
          {MODES.map((name) => (
            <button
              key={name}
              type="button"
              aria-pressed={active === name}
              disabled={reduced && name !== "off"}
              onClick={() => setMode(name)}
              className={control}
            >
              {name.toUpperCase()}
            </button>
          ))}
        </div>

        <div className="mt-2 flex items-center gap-2">
          <span className="cad-label">SPD</span>
          <button type="button" aria-label="Slower" disabled={speedIndex === 0} onClick={() => changeSpeed(-1)} className={`${control} w-11`}>
            <Minus aria-hidden="true" size={15} />
          </button>
          <output className="cad-label w-8 text-center">{SPEEDS[speedIndex]}x</output>
          <button type="button" aria-label="Faster" disabled={speedIndex === SPEEDS.length - 1} onClick={() => changeSpeed(1)} className={`${control} w-11`}>
            <Plus aria-hidden="true" size={15} />
          </button>
          <button
            type="button"
            disabled={active !== "snow" && active !== "sand"}
            onClick={() => setWipes(wipes + 1)}
            className={`${control} ml-auto`}
          >
            WIPE
          </button>
        </div>

        <button type="button" aria-pressed={sfx} onClick={() => setSfx(!sfx)} className={`${control} mt-2 w-full`}>
          SFX: {sfx ? "ON" : "OFF"}
        </button>

        {reduced && <p className="cad-label mt-2">Paused: Reduced Motion active</p>}
      </div>
    </aside>
  );
}
