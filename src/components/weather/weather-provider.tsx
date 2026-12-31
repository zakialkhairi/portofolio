"use client";

import {
  createContext,
  type ReactNode,
  useCallback,
  useContext,
  useMemo,
  useState,
} from "react";
import { usePrefersReducedMotion } from "@/components/motion/motion-provider";
import { WeatherCanvasOverlay } from "@/components/weather/weather-canvas-overlay";
import {
  stepWeatherSpeed,
  type WeatherMode,
  type WeatherSpeed,
} from "@/lib/weather";

type WeatherContextValue = {
  mode: WeatherMode;
  speed: WeatherSpeed;
  wipeVersion: number;
  reducedMotion: boolean;
  reducedMotionAttempted: boolean;
  popoverOpen: boolean;
  setPopoverOpen: (open: boolean) => void;
  setMode: (mode: WeatherMode) => void;
  setSpeed: (speed: WeatherSpeed) => void;
  stepSpeed: (delta: -1 | 1) => void;
  wipeClear: () => void;
};

const WeatherContext = createContext<WeatherContextValue | null>(null);

export function WeatherProvider({ children }: { children: ReactNode }) {
  const reducedMotion = usePrefersReducedMotion();
  const [rawMode, setRawMode] = useState<WeatherMode>("off");
  const [speed, setSpeed] = useState<WeatherSpeed>(1);
  const [wipeVersion, setWipeVersion] = useState(0);
  const [reducedMotionAttempted, setReducedMotionAttempted] = useState(false);
  const [popoverOpen, setPopoverOpen] = useState(false);

  // Under prefers-reduced-motion, keep active particle modes off so no canvas or rAF mounts.
  const mode: WeatherMode = reducedMotion ? "off" : rawMode;

  const setMode = useCallback(
    (next: WeatherMode) => {
      if (next !== "off" && reducedMotion) {
        setRawMode("off");
        setReducedMotionAttempted(true);
        return;
      }
      setReducedMotionAttempted(false);
      setRawMode(next);
    },
    [reducedMotion],
  );

  const stepSpeed = useCallback((delta: -1 | 1) => {
    setSpeed((current) => stepWeatherSpeed(current, delta));
  }, []);

  const wipeClear = useCallback(() => {
    setWipeVersion((version) => version + 1);
  }, []);

  const value = useMemo<WeatherContextValue>(
    () => ({
      mode,
      speed,
      wipeVersion,
      reducedMotion,
      reducedMotionAttempted,
      popoverOpen,
      setPopoverOpen,
      setMode,
      setSpeed,
      stepSpeed,
      wipeClear,
    }),
    [
      mode,
      speed,
      wipeVersion,
      reducedMotion,
      reducedMotionAttempted,
      popoverOpen,
      setMode,
      stepSpeed,
      wipeClear,
    ],
  );

  return (
    <WeatherContext.Provider value={value}>
      {children}
      {/* Never mount canvas elements or animation loops while mode is off. */}
      {mode !== "off" && (
        <WeatherCanvasOverlay mode={mode} speed={speed} wipeVersion={wipeVersion} />
      )}
    </WeatherContext.Provider>
  );
}

export function useWeather(): WeatherContextValue {
  const context = useContext(WeatherContext);
  if (!context) {
    throw new Error("useWeather must be used within WeatherProvider");
  }
  return context;
}
