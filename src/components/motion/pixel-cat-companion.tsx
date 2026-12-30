"use client";

import { useEffect, useRef, useState } from "react";
import {
  CAT_HEIGHT,
  CAT_WIDTH,
  catAt,
  homeOf,
  IDLE_MS,
  isRunning,
  pointAt,
  SPRITES,
  spriteOf,
  step,
} from "@/lib/pixel-cat";

const LOAF = "/sprites/cat/loaf-left.png";
// Same width as Tailwind's md, where the cat is shown.
const CAN_CHASE =
  "(min-width: 48rem) and (pointer: fine) and (prefers-reduced-motion: no-preference)";

/** Sleeps at the foot of the page and runs to the pointer. Only a mouse with motion allowed wakes it. */
export function PixelCatCompanion() {
  const element = useRef<HTMLDivElement>(null);
  const [sprite, setSprite] = useState(LOAF);

  useEffect(() => {
    const { body } = document;
    const canChase = window.matchMedia(CAN_CHASE);
    let home = homeOf(body.clientWidth, body.clientHeight);
    let cat = catAt(home);
    let frame = 0;
    let previous = 0;
    let bedtime: ReturnType<typeof setTimeout> | undefined;

    function draw(now: number) {
      const style = element.current?.style;
      if (!style) return;
      const [x, y] = [Math.round(cat.x - CAT_WIDTH / 2), Math.round(cat.y - CAT_HEIGHT / 2)];
      style.transform = `translate3d(${x}px, ${y}px, 0)`;
      style.visibility = "visible";
      setSprite(spriteOf(cat, now));
    }

    function tick(now: number) {
      // A frame can be late, after a hidden tab for example. The cap keeps it from jumping.
      step(cat, home, now, Math.min(Math.max(now - previous, 0), 50) / 1000);
      previous = now;
      draw(now);
      frame = isRunning(cat) ? requestAnimationFrame(tick) : 0;
      // No frames while it sits: one timer sends it home.
      if (cat.state === "ALERT_SIT") bedtime = setTimeout(run, cat.movedAt + IDLE_MS - now);
    }

    function run() {
      clearTimeout(bedtime);
      if (frame) return;
      previous = performance.now();
      frame = requestAnimationFrame(tick);
    }

    function onPointerMove({ pageX, pageY }: PointerEvent) {
      if (!canChase.matches || document.querySelector("dialog[open]")) return;
      pointAt(cat, { x: pageX, y: pageY }, body.clientWidth, body.clientHeight, performance.now());
      if (cat.state !== "HOME_LOAF") run();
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

    // Held here, so the browser keeps all 8 ready and no frame of the run is blank.
    const ready: HTMLImageElement[] = [];
    function preload() {
      if (ready.length > 0) return;
      for (const src of SPRITES) ready.push(Object.assign(new Image(), { src }));
    }

    // The page grows and shrinks, with the Education details for example.
    const resize = new ResizeObserver(() => {
      home = homeOf(body.clientWidth, body.clientHeight);
      if (cat.state === "HOME_LOAF") goHome();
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
      ref={element}
      aria-hidden="true"
      className="pointer-events-none invisible absolute top-0 left-0 z-30 hidden select-none md:block"
    >
      {/* eslint-disable-next-line @next/next/no-img-element -- next/image would smooth the pixels */}
      <img
        src={sprite}
        alt=""
        width={CAT_WIDTH}
        height={CAT_HEIGHT}
        loading="eager"
        decoding="sync"
        className="max-w-none drop-shadow-[0_1px_1px_rgb(0_0_0/0.3)] [image-rendering:pixelated]"
      />
    </div>
  );
}
