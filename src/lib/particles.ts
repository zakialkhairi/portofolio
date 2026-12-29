export type FxMode = "snow" | "rain" | "sand";
export type Particle = { x: number; y: number; vx: number; vy: number; size: number };

/** Width of one pile column, in px. */
export const COLUMN = 4;
/** Deepest a pile can get, so it never covers much of the screen. */
export const PILE_CAP = 40;

const between = (min: number, max: number) => min + Math.random() * (max - min);

// Speeds in px per second, sizes in px.
type Range = [min: number, max: number];
const kinds: Record<FxMode, { vx: Range; vy: Range; size: Range }> = {
  snow: { vx: [-15, 15], vy: [30, 70], size: [1, 2.5] },
  rain: { vx: [-40, -20], vy: [500, 700], size: [1.5, 2.5] },
  sand: { vx: [-6, 6], vy: [180, 280], size: [1.5, 2.5] },
};

export function spawn(mode: FxMode, width: number, y = -10): Particle {
  const { vx, vy, size } = kinds[mode];
  return { x: between(0, width), y, vx: between(...vx), vy: between(...vy), size: between(...size) };
}

/** Moves one particle. Snow and sand pile up where they land; rain just recycles. */
export function step(p: Particle, piles: Float32Array, width: number, height: number, dt: number, mode: FxMode) {
  p.x = (p.x + p.vx * dt + width) % width;
  p.y += p.vy * dt;

  const column = Math.floor(p.x / COLUMN);
  if (p.y < height - (mode === "rain" ? 0 : (piles[column] ?? 0))) return;

  if (mode !== "rain") {
    // Spread over neighbours so the pile reads as a slope, not as single spikes.
    for (let offset = -2; offset <= 2; offset++) {
      const i = column + offset;
      if (i >= 0 && i < piles.length) piles[i] = Math.min(PILE_CAP, piles[i] + p.size / (1 + Math.abs(offset)));
    }
  }
  Object.assign(p, spawn(mode, width));
}
