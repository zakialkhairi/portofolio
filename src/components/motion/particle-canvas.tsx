"use client";

import { type RefObject, useEffect, useRef } from "react";
import { COLUMN, type FxMode, type Particle, spawn, step } from "@/lib/particles";

type Props = { mode: FxMode; speed: RefObject<number> };

/** Loaded and mounted only while an effect is on. Remounting it clears the piles. */
export default function ParticleCanvas({ mode, speed }: Props) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context) return;

    let width = 0;
    let height = 0;
    let color = "";
    let particles: Particle[] = [];
    let piles = new Float32Array(0);

    function resize() {
      const ratio = Math.min(window.devicePixelRatio, 1.5);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas!.width = width * ratio;
      canvas!.height = height * ratio;
      context!.setTransform(ratio, 0, 0, ratio, 0, 0);
      piles = new Float32Array(Math.ceil(width / COLUMN));
      particles = Array.from({ length: width < 768 ? 30 : 60 }, () => spawn(mode, width, Math.random() * height));
    }
    function readColor() {
      color = getComputedStyle(document.documentElement).getPropertyValue("--fg-subtle");
    }

    resize();
    readColor();
    window.addEventListener("resize", resize);
    const theme = new MutationObserver(readColor);
    theme.observe(document.documentElement, { attributeFilter: ["data-theme"] });

    // Browsers stop requestAnimationFrame in hidden tabs; the dt cap absorbs the gap on return.
    let last = performance.now();
    let frame = requestAnimationFrame(function draw(now) {
      const dt = Math.min((now - last) / 1000, 0.05) * speed.current;
      last = now;
      context.clearRect(0, 0, width, height);
      context.fillStyle = color;

      for (const particle of particles) {
        step(particle, piles, width, height, dt, mode);
        const { x, y, size } = particle;
        if (mode === "rain") context.fillRect(x, y, 1, size * 6);
        else if (mode === "sand") context.fillRect(x, y, size, size);
        else {
          context.beginPath();
          context.arc(x, y, size, 0, Math.PI * 2);
          context.fill();
        }
      }
      piles.forEach((depth, column) => {
        if (depth > 0) context.fillRect(column * COLUMN, height - depth, COLUMN, depth);
      });

      frame = requestAnimationFrame(draw);
    });

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
      theme.disconnect();
    };
  }, [mode, speed]);

  return <canvas ref={ref} aria-hidden="true" className="pointer-events-none fixed inset-0 z-(--z-fx) size-full" />;
}
