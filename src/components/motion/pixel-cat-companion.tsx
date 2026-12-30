"use client";

/* eslint-disable @next/next/no-img-element -- next/image would smooth the pixels */

import { useEffect, useRef, useState } from "react";
import {
  CAT_HEIGHT,
  CAT_WIDTH,
  catAt,
  doorwayOf,
  HOUSE_EMPTY,
  HOUSE_OCCUPIED,
  IDLE_MS,
  isRunning,
  pointAt,
  SPRITES,
  spriteOf,
  step,
} from "@/lib/pixel-cat";

// Same width as Tailwind's md, where the house is shown.
const CAN_CHASE =
  "(min-width: 48rem) and (pointer: fine) and (prefers-reduced-motion: no-preference)";

/** Lives in the house at the foot of the page. Only a mouse with motion allowed calls it out. */
export function PixelCatCompanion() {
  const house = useRef<HTMLDivElement>(null);
  const element = useRef<HTMLDivElement>(null);
  // Null is in the house. One value switches both pictures at once, so there is never a second cat.
  const [sprite, setSprite] = useState<string | null>(null);
  const isInHouse = sprite === null;

  useEffect(() => {
    const { body } = document;
    const box = house.current;
    if (!box) return;
    const canChase = window.matchMedia(CAN_CHASE);
    let home = doorwayOf(box);
    let cat = catAt(home);
    let frame = 0;
    let previous = 0;
    let bedtime: ReturnType<typeof setTimeout> | undefined;

    function draw(now: number) {
      const style = element.current?.style;
      if (!style) return;
      const [x, y] = [Math.round(cat.x - CAT_WIDTH / 2), Math.round(cat.y - CAT_HEIGHT / 2)];
      style.transform = `translate3d(${x}px, ${y}px, 0)`;
      setSprite(spriteOf(cat, now));
    }

    function tick(now: number) {
      // The first frame takes no step, so the cat appears in the door itself.
      // A later one can be late, after a hidden tab for example. The cap keeps it from jumping.
      step(cat, home, now, previous ? Math.min(now - previous, 50) / 1000 : 0);
      previous = now;
      draw(now);
      frame = isRunning(cat) ? requestAnimationFrame(tick) : 0;
      // No frames while it sits: one timer sends it home.
      if (cat.state === "ALERT_SIT") bedtime = setTimeout(run, cat.movedAt + IDLE_MS - now);
    }

    function run() {
      clearTimeout(bedtime);
      if (frame) return;
      previous = 0;
      frame = requestAnimationFrame(tick);
    }

    function onPointerMove({ pageX, pageY }: PointerEvent) {
      if (!isReady || !canChase.matches || document.querySelector("dialog[open]")) return;
      pointAt(cat, { x: pageX, y: pageY }, body.clientWidth, body.clientHeight, performance.now());
      if (cat.state !== "HOME_IN_HOUSE") run();
    }

    function goHome() {
      cancelAnimationFrame(frame);
      clearTimeout(bedtime);
      frame = 0;
      cat = catAt(home);
      draw(0);
    }

    function onChaseChange() {
      if (canChase.matches) preload();
      else goHome();
    }

    // The cat stays inside until all 8 pictures are ready, so no swap is blank.
    let pictures: HTMLImageElement[] = [];
    let isReady = false;
    function preload() {
      if (pictures.length > 0) return;
      pictures = SPRITES.map((src) => Object.assign(new Image(), { src }));
      Promise.all(pictures.map((picture) => picture.decode())).then(
        () => {
          isReady = true;
        },
        () => {}, // One is missing: the house stays as it is.
      );
    }

    // The page grows and shrinks, with the Education details for example.
    const resize = new ResizeObserver(() => {
      home = doorwayOf(box);
      if (cat.state === "HOME_IN_HOUSE") goHome();
    });

    if (canChase.matches) preload();
    resize.observe(body);
    canChase.addEventListener("change", onChaseChange);
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      clearTimeout(bedtime);
      resize.disconnect();
      canChase.removeEventListener("change", onChaseChange);
      window.removeEventListener("pointermove", onPointerMove);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none hidden select-none [image-rendering:pixelated] md:block"
    >
      <div
        ref={house}
        className="absolute right-6 bottom-4 z-20 drop-shadow-[0_4px_6px_rgb(0_0_0/0.35)]"
      >
        {/* One at a time: drawn twice, the edges get darker on screens with a fractional scale. */}
        <img
          src={HOUSE_EMPTY}
          alt=""
          width={104}
          height={106}
          loading="lazy"
          decoding="sync"
          className={isInHouse ? "opacity-0" : "opacity-100"}
        />
        <img
          src={HOUSE_OCCUPIED}
          alt=""
          width={104}
          height={106}
          loading="lazy"
          decoding="sync"
          className={`absolute inset-0 ${isInHouse ? "opacity-100" : "opacity-0"}`}
        />
      </div>
      <div ref={element} className="absolute top-0 left-0 z-30">
        {sprite && (
          <img
            src={sprite}
            alt=""
            width={CAT_WIDTH}
            height={CAT_HEIGHT}
            decoding="sync"
            className="max-w-none drop-shadow-[0_1px_1px_rgb(0_0_0/0.3)]"
          />
        )}
      </div>
    </div>
  );
}
