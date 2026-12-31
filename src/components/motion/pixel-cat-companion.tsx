"use client";

/* eslint-disable @next/next/no-img-element -- next/image would smooth the pixels */

import { useEffect, useRef, useState } from "react";
import {
  BED_HEIGHT,
  BED_WIDTH,
  bedCornerOf,
  bedFacingOf,
  CAT_HEIGHT,
  CAT_WIDTH,
  clampBed,
  IDLE_MS,
  isRunning,
  type Point,
  pointAt,
  scrollSpeed,
  sleepingCat,
  SPRITES,
  spriteOf,
  step,
  wake,
} from "@/lib/pixel-cat";

// The same width and pointer as the classes that show the bed.
const CAN_CHASE =
  "(min-width: 48rem) and (pointer: fine) and (prefers-reduced-motion: no-preference)";

/** To a whole device pixel. In between, the edge of the bed changes when its picture is swapped. */
function moveTo(element: HTMLElement, x: number, y: number) {
  const snap = (value: number) => Math.round(value * devicePixelRatio) / devicePixelRatio;
  element.style.transform = `translate3d(${snap(x)}px, ${snap(y)}px, 0)`;
}

/** Sleeps in the bottom corner until a mouse touches it. While it is up, its bed can be dragged. */
export function PixelCatCompanion() {
  const bedElement = useRef<HTMLDivElement>(null);
  const catElement = useRef<HTMLDivElement>(null);
  // Null is on the bed. One value switches both pictures at once, so there is never a second cat.
  const [sprite, setSprite] = useState<string | null>(null);
  const [bedFacing, setBedFacing] = useState<"left" | "right">("left");
  const [isDragging, setIsDragging] = useState(false);
  const isOnBed = sprite === null;

  useEffect(() => {
    const { body } = document;
    const box = bedElement.current;
    if (!box) return;
    const canChase = window.matchMedia(CAN_CHASE);
    const listeners = new AbortController();
    const cat = sleepingCat();
    let bed: Point = { x: 0, y: 0 };
    let hasBeenDragged = false;
    let pointer: Point = { x: 0, y: 0 }; // In the window, so a dragged bed also follows a scroll.
    let grip: (Point & { pickedUpAt: number }) | null = null; // Where the pointer holds the bed.
    let frame = 0;
    let previous = 0;
    let bedtime: ReturnType<typeof setTimeout> | undefined;

    const onPage = () => ({ x: pointer.x + window.scrollX, y: pointer.y + window.scrollY });

    /** Until it is dragged, the bed stays in the corner. */
    const placeBed = (to = bed) => {
      const [width, height] = [body.clientWidth, body.clientHeight];
      bed = hasBeenDragged ? clampBed(to, width, height) : bedCornerOf(width, height);
      box.style.inset = "0 auto auto 0"; // Page coordinates, instead of the corner in the classes.
      moveTo(box, bed.x, bed.y);
      setBedFacing(bedFacingOf(bed, width));
    };

    function draw(now: number) {
      if (!catElement.current) return;
      moveTo(catElement.current, cat.x - CAT_WIDTH / 2, cat.y - CAT_HEIGHT / 2);
      setSprite(spriteOf(cat, now));
    }

    function tick(now: number) {
      // The first frame takes no step, so the cat appears beside the bed itself.
      // A later one can be late, after a hidden tab for example. The cap keeps it from jumping.
      const seconds = previous ? Math.min(now - previous, 50) / 1000 : 0;
      previous = now;
      if (grip) {
        const speed = scrollSpeed(pointer.y, grip.pickedUpAt, window.innerHeight);
        if (speed) window.scrollBy({ top: speed * seconds, behavior: "instant" });
        const at = onPage();
        const to = { x: at.x - grip.x, y: at.y - grip.y };
        hasBeenDragged ||= Math.hypot(to.x - bed.x, to.y - bed.y) >= 1; // Not by a click.
        placeBed(to);
        pointAt(cat, at, body.clientWidth, body.clientHeight, now);
      }
      step(cat, bed, grip !== null, now, seconds);
      draw(now);
      if (grip || isRunning(cat)) {
        frame = requestAnimationFrame(tick);
        return;
      }
      frame = 0;
      // No frames while it sits: one timer sends it home.
      if (cat.state === "ALERT_SIT") bedtime = setTimeout(run, cat.movedAt + IDLE_MS - now);
    }

    function run() {
      clearTimeout(bedtime);
      if (frame) return;
      previous = 0;
      frame = requestAnimationFrame(tick);
    }

    function onPointerMove(event: PointerEvent) {
      // The button can go up where no event reaches the page, in another window for example.
      if (grip && !event.buttons) drop();
      // Safari also sends this event when the page scrolls under a pointer that rests.
      if (event.clientX === pointer.x && event.clientY === pointer.y) return;
      pointer = { x: event.clientX, y: event.clientY };
      if (!isReady || !canChase.matches || document.querySelector("dialog[open]")) return;
      if (cat.state === "RESTING_ON_BED") {
        if (!box?.contains(event.target as Node)) return;
        wake(cat, bed, onPage());
      }
      pointAt(cat, onPage(), body.clientWidth, body.clientHeight, performance.now());
      run();
    }

    function onPointerDown(event: PointerEvent) {
      // Locked while the cat lies on it.
      if (cat.state === "RESTING_ON_BED" || event.button !== 0) return;
      event.preventDefault(); // Or the browser drags a ghost of the picture.
      box?.setPointerCapture(event.pointerId);
      pointer = { x: event.clientX, y: event.clientY };
      const at = onPage();
      grip = { x: at.x - bed.x, y: at.y - bed.y, pickedUpAt: pointer.y };
      cat.state = "CHASING";
      setIsDragging(true);
      run();
    }

    function drop() {
      grip = null;
      setIsDragging(false);
    }

    function goHome() {
      cancelAnimationFrame(frame);
      clearTimeout(bedtime);
      frame = 0;
      drop();
      cat.state = "RESTING_ON_BED";
      draw(0);
    }

    function onChaseChange() {
      placeBed();
      if (canChase.matches) preload();
      else goHome();
    }

    // The cat stays on its bed until all 9 pictures are ready, so no swap is blank.
    let pictures: HTMLImageElement[] = [];
    let isReady = false;
    function preload() {
      if (pictures.length > 0) return;
      pictures = SPRITES.map((src) => Object.assign(new Image(), { src }));
      Promise.all(pictures.map((picture) => picture.decode())).then(
        () => {
          isReady = true;
        },
        () => {}, // One is missing: the cat sleeps on.
      );
    }

    // The page grows and shrinks, with the Education details for example.
    const resize = new ResizeObserver(() => placeBed());

    if (canChase.matches) preload();
    resize.observe(body);
    const { signal } = listeners;
    canChase.addEventListener("change", onChaseChange, { signal });
    window.addEventListener("pointermove", onPointerMove, { passive: true, signal });
    box.addEventListener("pointerdown", onPointerDown, { signal });
    // Follows pointerup and pointercancel, and also a capture that the system takes away.
    box.addEventListener("lostpointercapture", drop, { signal });
    return () => {
      cancelAnimationFrame(frame);
      clearTimeout(bedtime);
      resize.disconnect();
      listeners.abort();
    };
  }, []);

  const bedClasses = isOnBed
    ? "cursor-default before:absolute before:-inset-3" // 12px more room to touch the cat.
    : isDragging
      ? "cursor-grabbing"
      : "cursor-grab";

  return (
    <div
      aria-hidden="true"
      className="hidden select-none [image-rendering:pixelated] md:pointer-fine:block"
    >
      {/* The shadows are on the wrappers. On the image itself, Chrome blurs it at 125% to 175%. */}
      <div
        ref={bedElement}
        className={`absolute right-6 bottom-10 z-20 touch-none drop-shadow-[0_2px_2px_rgb(0_0_0/0.25)] ${bedClasses}`}
      >
        <img
          src={`/sprites/cat/bed-${isOnBed ? `occupied-${bedFacing}` : "empty"}.png`}
          alt=""
          width={BED_WIDTH}
          height={BED_HEIGHT}
          loading="lazy"
          decoding="sync"
          draggable={false}
          className={`max-w-none transition-[scale] duration-150 ease-out ${isDragging ? "scale-[1.04]" : ""}`}
        />
      </div>
      {/* Lets every click through, to the page and to the bed under it. */}
      <div
        ref={catElement}
        className="pointer-events-none absolute top-0 left-0 z-30 drop-shadow-[0_1px_1px_rgb(0_0_0/0.3)]"
      >
        {sprite && (
          <img
            src={sprite}
            alt=""
            width={CAT_WIDTH}
            height={CAT_HEIGHT}
            decoding="sync"
            className="max-w-none"
          />
        )}
      </div>
    </div>
  );
}
