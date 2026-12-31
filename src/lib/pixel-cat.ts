/** Behaviour of the cat and its bed on the home page, in page coordinates. */
export type Point = { x: number; y: number };
export type CatState = "RESTING_ON_BED" | "CHASING" | "ALERT_SIT" | "RETURNING";
/** The point of a cat is its centre. The point of a bed is its top left corner. */
export type Cat = Point & {
  state: CatState;
  facing: "left" | "right";
  target: Point;
  /** When the pointer last moved. */
  movedAt: number;
  /** When it last had some way to go. */
  ranAt: number;
};

export const CAT_WIDTH = 60;
export const CAT_HEIGHT = 45;
export const BED_WIDTH = 72;
export const BED_HEIGHT = 53;
export const IDLE_MS = 5_000;

const SPEED = 215; // px per second
const STRIDE_MS = 145;
const STOP_DISTANCE = 26;
const FOLLOW_DISTANCE = 36; // Wider than the stop, so a trembling hand does not make it run.
const HOME_DISTANCE = 10;
const STEP_OUT = 18;
const SCROLL_EDGE = 96; // The header takes 56 of it.

const clamp = (value: number, min: number, max: number) => Math.max(min, Math.min(value, max));

/** The middle of the lying cat, so the paws land on the cushion and not on the front edge. */
export const getBedRestPoint = (bed: Point): Point => ({
  x: bed.x + BED_WIDTH / 2,
  y: bed.y + BED_HEIGHT * 0.38,
});

/** Where the bed starts, above the bottom hatch separator. Matches the initial classes in PixelCatCompanion. */
export const bedCornerOf = (width: number, height: number): Point => ({
  x: width - BED_WIDTH - 24,
  y: height - BED_HEIGHT - 40,
});

/** Keeps the whole bed on the page and below the header. */
export const clampBed = ({ x, y }: Point, width: number, height: number): Point => ({
  x: clamp(x, 12, width - BED_WIDTH - 12),
  y: clamp(y, 72, height - BED_HEIGHT - 12),
});

/** On its bed the cat looks at the middle of the page. */
export const bedFacingOf = (bed: Point, width: number) =>
  bed.x + BED_WIDTH / 2 > width / 2 ? "left" : "right";

/** How fast a dragged bed scrolls the page near the top or bottom of the window, in px per second. */
export function scrollSpeed(y: number, pickedUpAt: number, windowHeight: number) {
  // Counted from where it was picked up, so a click near the edge does not scroll.
  const above = Math.min(y - Math.min(SCROLL_EDGE, pickedUpAt), 0);
  const below = Math.max(y - Math.max(windowHeight - SCROLL_EDGE, pickedUpAt), 0);
  return clamp(above + below, -SCROLL_EDGE, SCROLL_EDGE) * 8;
}

export const sleepingCat = (): Cat => ({
  x: 0,
  y: 0,
  state: "RESTING_ON_BED",
  facing: "left",
  target: { x: 0, y: 0 },
  movedAt: 0,
  ranAt: 0,
});

export const isRunning = ({ state }: Cat) => state === "CHASING" || state === "RETURNING";

function face(cat: Cat, dx: number) {
  // Straight up or down keeps the side it has, or rounding would flip it every frame.
  if (Math.abs(dx) >= 1) cat.facing = dx > 0 ? "right" : "left";
}

/** The pointer touched the cat on its bed. It gets up on that side. */
export function wake(cat: Cat, bed: Point, pointer: Point) {
  const rest = getBedRestPoint(bed);
  cat.x = rest.x + (pointer.x < rest.x ? -STEP_OUT : STEP_OUT);
  cat.y = rest.y;
  cat.state = "CHASING";
}

/** The pointer moved. A cat on its bed does not notice: only wake() gets it up. */
export function pointAt(cat: Cat, pointer: Point, width: number, height: number, now: number) {
  if (cat.state === "RESTING_ON_BED") return;
  // Kept inside the page, so it never runs on the spot against an edge.
  cat.target = {
    x: clamp(pointer.x, 16 + CAT_WIDTH / 2, width - 10 - CAT_WIDTH / 2),
    y: clamp(pointer.y, CAT_HEIGHT / 2, height - CAT_HEIGHT / 2),
  };
  cat.movedAt = now;
  const distance = Math.hypot(cat.target.x - cat.x, cat.target.y - cat.y);
  if (cat.state !== "ALERT_SIT" || distance > FOLLOW_DISTANCE) cat.state = "CHASING";
  else face(cat, pointer.x - cat.x);
}

export function step(cat: Cat, bed: Point, isDragging: boolean, now: number, seconds: number) {
  // Also on the way to a pointer it has not reached. A drag keeps movedAt fresh.
  if (cat.state !== "RESTING_ON_BED" && now - cat.movedAt >= IDLE_MS) cat.state = "RETURNING";
  if (!isRunning(cat)) return;

  const returning = cat.state === "RETURNING";
  const goal = returning ? getBedRestPoint(bed) : cat.target;
  const [dx, dy] = [goal.x - cat.x, goal.y - cat.y];
  const distance = Math.hypot(dx, dy);
  const left = distance - (returning ? HOME_DISTANCE : STOP_DISTANCE);
  const stride = Math.min(SPEED * seconds, Math.max(left, 0));
  face(cat, dx);
  if (left > 0.1) cat.ranAt = now; // Rounding always leaves a trace.
  if (distance > 0) {
    cat.x += (dx / distance) * stride;
    cat.y += (dy / distance) * stride;
  }
  if (left > stride) return;
  if (returning) cat.state = "RESTING_ON_BED";
  else if (!isDragging) cat.state = "ALERT_SIT";
}

/** Null on the bed, where the picture of the bed shows it. */
export function spriteOf(cat: Cat, now: number) {
  if (cat.state === "RESTING_ON_BED") return null;
  // Beside a bed that is held still it waits, instead of running on the spot.
  const isMoving = isRunning(cat) && now - cat.ranAt < STRIDE_MS;
  const pose = isMoving ? `run${(Math.floor(now / STRIDE_MS) % 2) + 1}` : "sit";
  return `/sprites/cat/${pose}-${cat.facing}.png`;
}

export const SPRITES = [
  "bed-empty",
  "bed-occupied-left",
  "bed-occupied-right",
  "sit-left",
  "sit-right",
  "run1-left",
  "run1-right",
  "run2-left",
  "run2-right",
].map((name) => `/sprites/cat/${name}.png`);
