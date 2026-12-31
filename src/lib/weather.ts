export type WeatherMode = "off" | "rain" | "snow" | "autumn";
export type ActiveWeatherMode = Exclude<WeatherMode, "off">;
export type WeatherSpeed = 0.5 | 1 | 1.5 | 2;

export const WEATHER_SPEEDS: readonly WeatherSpeed[] = [0.5, 1, 1.5, 2];

export const WEATHER_MODE_META: Record<WeatherMode, { label: string; badge: string }> = {
  off: { label: "Off", badge: "OFF" },
  rain: { label: "Rain", badge: "RAIN" },
  snow: { label: "Snow", badge: "SNOW" },
  autumn: { label: "Autumn", badge: "AUTUMN" },
};

export const MOBILE_BREAKPOINT = 768;
export const MAX_SETTLED_LEAVES = 25;
export const AUTUMN_WIND_RADIUS = 80;

/** Cap retina backing store at 1.5x so 4K/HiDPI screens keep 60fps canvas fills light. */
export function clampDpr(dpr: number): number {
  if (!Number.isFinite(dpr) || dpr <= 0) return 1;
  return Math.min(Math.max(dpr, 1), 1.5);
}

/** Step speed cleanly across the discrete 0.5x to 2x scale. */
export function stepWeatherSpeed(current: WeatherSpeed, delta: -1 | 1): WeatherSpeed {
  const index = WEATHER_SPEEDS.indexOf(current);
  const safeIndex = index === -1 ? 1 : index;
  const nextIndex = Math.max(0, Math.min(WEATHER_SPEEDS.length - 1, safeIndex + delta));
  return WEATHER_SPEEDS[nextIndex];
}

export function formatWeatherSpeed(speed: WeatherSpeed): string {
  return `${speed}x`;
}

/** Halve active particle counts below 768px to save mobile battery and fill rate. */
export function getParticleBudget(mode: ActiveWeatherMode, viewportWidth: number): number {
  const mobile = viewportWidth < MOBILE_BREAKPOINT;
  switch (mode) {
    case "rain":
      return mobile ? 52 : 108;
    case "snow":
      return mobile ? 42 : 84;
    case "autumn":
      return mobile ? 18 : 36;
  }
}

/**
 * Bias passive condensation and frost slightly toward the margins outside the 768px reading rail
 * while still allowing sparse accumulation across the center column.
 */
export function sampleEdgeBiasedX(viewportWidth: number, random: () => number): number {
  if (viewportWidth <= 820) return random() * viewportWidth;
  const railWidth = 768;
  const gutter = (viewportWidth - railWidth) / 2;
  const roll = random();
  if (roll < 0.34) return random() * (gutter + 72);
  if (roll < 0.68) return viewportWidth - random() * (gutter + 72);
  return random() * viewportWidth;
}

export type Point2D = { x: number; y: number };

/** Interpolate points between consecutive pointer samples so rapid wiping leaves no gaps. */
export function interpolateWipeSegment(
  fromX: number,
  fromY: number,
  toX: number,
  toY: number,
  spacing = 12,
): Point2D[] {
  const dx = toX - fromX;
  const dy = toY - fromY;
  const distance = Math.hypot(dx, dy);
  if (distance <= spacing) return [{ x: toX, y: toY }];
  const steps = Math.min(Math.ceil(distance / spacing), 40);
  const points: Point2D[] = [];
  for (let i = 1; i <= steps; i++) {
    const t = i / steps;
    points.push({ x: fromX + dx * t, y: fromY + dy * t });
  }
  return points;
}

export type WindImpulse = { vx: number; vy: number; spin: number };

/** Directional wind impulse when the cursor passes near a falling or settled autumn leaf. */
export function computeWindImpulse(
  leafX: number,
  leafY: number,
  cursorX: number,
  cursorY: number,
  cursorVx: number,
  cursorVy: number,
  radius = AUTUMN_WIND_RADIUS,
): WindImpulse | null {
  const dx = leafX - cursorX;
  const dy = leafY - cursorY;
  const distance = Math.hypot(dx, dy);
  if (distance >= radius) return null;

  const cursorSpeed = Math.hypot(cursorVx, cursorVy);
  if (cursorSpeed < 18) return null;

  const falloff = 1 - distance / radius;
  const strength = falloff * falloff;
  const safeDist = distance > 1 ? distance : 1;
  const radialPush = 58 * strength;
  const clampedVx = Math.max(-780, Math.min(780, cursorVx));
  const clampedVy = Math.max(-780, Math.min(780, cursorVy));

  return {
    vx: clampedVx * 0.42 * strength + (dx / safeDist) * radialPush,
    vy: clampedVy * 0.34 * strength + (dy / safeDist) * radialPush - 46 * strength,
    spin: ((clampedVx >= 0 ? 1 : -1) * Math.min(cursorSpeed / 260, 2.4) + (dx >= 0 ? 0.5 : -0.5)) * strength * 2.8,
  };
}
