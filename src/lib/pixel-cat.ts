/** Behaviour of the cat at the foot of the home page. Points are page coordinates of its centre. */
export type Point = { x: number; y: number };
export type CatState = "HOME_LOAF" | "CHASING" | "ALERT_SIT" | "RETURNING";
export type Cat = Point & {
  state: CatState;
  facing: "left" | "right";
  target: Point;
  /** When the pointer last moved. */
  movedAt: number;
};

export const CAT_WIDTH = 48;
export const CAT_HEIGHT = 36;
export const IDLE_MS = 10_000;

const SPEED = 210; // px per second
const STRIDE_MS = 145;
const STOP_DISTANCE = 26;
const WAKE_DISTANCE = 36; // Wider than the stop, so a trembling hand does not wake it.
const HOME_DISTANCE = 6;
const FLOOR = 32; // The last panel separator. The cat sits on its upper line.

const clamp = (value: number, min: number, max: number) => Math.max(min, Math.min(value, max));

export const homeOf = (width: number, height: number): Point => ({
  x: width - 64 + CAT_WIDTH / 2,
  y: height - FLOOR - CAT_HEIGHT / 2,
});

export const catAt = (home: Point): Cat => ({
  ...home,
  state: "HOME_LOAF",
  facing: "left",
  target: home,
  movedAt: 0,
});

export const isRunning = ({ state }: Cat) => state === "CHASING" || state === "RETURNING";

function face(cat: Cat, dx: number) {
  // Straight up or down keeps the side it has, or rounding would flip it every frame.
  if (Math.abs(dx) >= 1) cat.facing = dx > 0 ? "right" : "left";
}

/** The pointer moved. Only the lower half of the page wakes a cat that is at home. */
export function pointAt(cat: Cat, pointer: Point, width: number, height: number, now: number) {
  if (cat.state === "HOME_LOAF" && pointer.y < height / 2) return;
  // Kept inside the page, so it never runs on the spot against an edge.
  cat.target = {
    x: clamp(pointer.x, 16 + CAT_WIDTH / 2, width - 64 + CAT_WIDTH / 2),
    y: clamp(pointer.y, CAT_HEIGHT / 2, height - CAT_HEIGHT / 2),
  };
  cat.movedAt = now;
  const distance = Math.hypot(cat.target.x - cat.x, cat.target.y - cat.y);
  if (cat.state !== "ALERT_SIT" || distance > WAKE_DISTANCE) cat.state = "CHASING";
  else face(cat, pointer.x - cat.x);
}

export function step(cat: Cat, home: Point, now: number, seconds: number) {
  if (cat.state === "ALERT_SIT" && now - cat.movedAt >= IDLE_MS) cat.state = "RETURNING";
  if (!isRunning(cat)) return;

  const returning = cat.state === "RETURNING";
  const goal = returning ? home : cat.target;
  const [dx, dy] = [goal.x - cat.x, goal.y - cat.y];
  const distance = Math.hypot(dx, dy);
  const left = distance - (returning ? HOME_DISTANCE : STOP_DISTANCE);
  const stride = Math.min(SPEED * seconds, Math.max(left, 0));
  face(cat, dx);
  if (distance > 0) {
    cat.x += (dx / distance) * stride;
    cat.y += (dy / distance) * stride;
  }
  if (left > stride) return;
  if (returning) Object.assign(cat, catAt(home));
  else cat.state = "ALERT_SIT";
}

export function spriteOf(cat: Cat, now: number) {
  const pose = isRunning(cat)
    ? `run${(Math.floor(now / STRIDE_MS) % 2) + 1}`
    : cat.state === "ALERT_SIT"
      ? "sit"
      : "loaf";
  return `/sprites/cat/${pose}-${cat.facing}.png`;
}

export const SPRITES = ["loaf", "sit", "run1", "run2"].flatMap((pose) => [
  `/sprites/cat/${pose}-left.png`,
  `/sprites/cat/${pose}-right.png`,
]);
