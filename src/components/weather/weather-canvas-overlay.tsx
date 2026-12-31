"use client";

import { useEffect, useRef } from "react";
import {
  type ActiveWeatherMode,
  AUTUMN_WIND_RADIUS,
  clampDpr,
  computeWindImpulse,
  getParticleBudget,
  interpolateWipeSegment,
  MAX_SETTLED_LEAVES,
  sampleEdgeBiasedX,
  type WeatherSpeed,
} from "@/lib/weather";

type Theme = "dark" | "light";

type RainStreak = {
  x: number;
  y: number;
  length: number;
  speed: number;
  depth: number; // 0 = far, 1 = near
  alpha: number;
};

type RainRunner = {
  x: number;
  y: number;
  radius: number;
  vy: number;
  life: number;
  maxLife: number;
  wobblePhase: number;
};

type Snowflake = {
  x: number;
  y: number;
  size: number;
  vy: number;
  swayAmp: number;
  swayFreq: number;
  phase: number;
  alpha: number;
  crisp: boolean;
};

type IceDustPuff = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  life: number;
  maxLife: number;
  alpha: number;
};

type AutumnLeaf = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  angle: number;
  spin: number;
  swayAmp: number;
  swayFreq: number;
  phase: number;
  tumblePhase: number;
  tumbleSpeed: number;
  color: string;
  alpha: number;
  shape: 0 | 1;
};

type SettledLeaf = {
  x: number;
  y: number;
  size: number;
  angle: number;
  color: string;
  alpha: number;
  shape: 0 | 1;
  age: number;
  maxAge: number;
};

const AUTUMN_COLORS = ["#c28840", "#a85a3a", "#b89b5e", "#8c4a32"] as const;
const RAIN_ANGLE_RAD = (12 * Math.PI) / 180;
const RAIN_SIN = Math.sin(RAIN_ANGLE_RAD);
const RAIN_COS = Math.cos(RAIN_ANGLE_RAD);

const FROST_GRID_COLS = 24;
const FROST_GRID_ROWS = 16;

function readDocumentTheme(): Theme {
  return document.documentElement.dataset.theme === "light" ? "light" : "dark";
}

function createLeafPaths(): [Path2D, Path2D] {
  // Slender pointed leaf silhouette
  const birch = new Path2D();
  birch.moveTo(0, -1);
  birch.bezierCurveTo(0.62, -0.58, 0.72, 0.35, 0, 1);
  birch.bezierCurveTo(-0.72, 0.35, -0.62, -0.58, 0, -1);
  birch.closePath();

  // Broad lobed autumn silhouette
  const maple = new Path2D();
  maple.moveTo(0, -1);
  maple.bezierCurveTo(0.45, -0.78, 0.92, -0.22, 0.68, 0.32);
  maple.bezierCurveTo(0.44, 0.68, 0.2, 0.84, 0, 1);
  maple.bezierCurveTo(-0.2, 0.84, -0.44, 0.68, -0.68, 0.32);
  maple.bezierCurveTo(-0.92, -0.22, -0.45, -0.78, 0, -1);
  maple.closePath();

  return [birch, maple];
}

function drawLeaf(
  ctx: CanvasRenderingContext2D,
  paths: [Path2D, Path2D],
  x: number,
  y: number,
  size: number,
  angle: number,
  scaleY: number,
  color: string,
  alpha: number,
  shape: 0 | 1,
) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angle);
  ctx.scale(size, size * scaleY);
  ctx.globalAlpha = alpha;
  ctx.fillStyle = color;
  ctx.fill(paths[shape]);

  // Subtle central vein keeps silhouette legible on both dark and light surfaces.
  ctx.strokeStyle = "rgba(0, 0, 0, 0.16)";
  ctx.lineWidth = 0.08;
  ctx.beginPath();
  ctx.moveTo(0, -0.78);
  ctx.lineTo(0, 0.92);
  ctx.stroke();
  ctx.restore();
}

function drawWaterDroplet(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  radius: number,
  theme: Theme,
) {
  const dark = theme === "dark";
  ctx.save();
  ctx.beginPath();
  ctx.arc(x, y, radius, 0, Math.PI * 2);
  ctx.fillStyle = dark ? "rgba(228, 228, 231, 0.14)" : "rgba(63, 63, 70, 0.11)";
  ctx.fill();
  ctx.lineWidth = 0.7;
  ctx.strokeStyle = dark ? "rgba(244, 244, 245, 0.28)" : "rgba(63, 63, 70, 0.24)";
  ctx.stroke();

  // Tiny upper-left specular glint
  ctx.beginPath();
  ctx.arc(x - radius * 0.3, y - radius * 0.3, Math.max(0.5, radius * 0.3), 0, Math.PI * 2);
  ctx.fillStyle = dark ? "rgba(255, 255, 255, 0.52)" : "rgba(255, 255, 255, 0.72)";
  ctx.fill();
  ctx.restore();
}

function drawMistPatch(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  radius: number,
  theme: Theme,
  strength = 1,
) {
  const dark = theme === "dark";
  const grad = ctx.createRadialGradient(x, y, 0, x, y, radius);
  const centerAlpha = (dark ? 0.026 : 0.024) * strength;
  const rgb = dark ? "212, 212, 216" : "82, 82, 91";
  grad.addColorStop(0, `rgba(${rgb}, ${centerAlpha})`);
  grad.addColorStop(0.55, `rgba(${rgb}, ${centerAlpha * 0.45})`);
  grad.addColorStop(1, `rgba(${rgb}, 0)`);
  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.arc(x, y, radius, 0, Math.PI * 2);
  ctx.fill();
}

function drawFrostSpeck(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  size: number,
  theme: Theme,
  alpha: number,
) {
  const dark = theme === "dark";
  ctx.fillStyle = dark ? `rgba(244, 244, 245, ${alpha})` : `rgba(113, 113, 122, ${alpha * 0.85})`;
  if (size <= 1.8) {
    ctx.fillRect(Math.round(x), Math.round(y), Math.ceil(size), Math.ceil(size));
    return;
  }
  ctx.beginPath();
  ctx.arc(x, y, size * 0.55, 0, Math.PI * 2);
  ctx.fill();
}

function wipeCircle(ctx: CanvasRenderingContext2D, x: number, y: number, radius: number) {
  ctx.save();
  ctx.globalCompositeOperation = "destination-out";
  const grad = ctx.createRadialGradient(x, y, radius * 0.15, x, y, radius);
  grad.addColorStop(0, "rgba(0, 0, 0, 0.96)");
  grad.addColorStop(0.62, "rgba(0, 0, 0, 0.55)");
  grad.addColorStop(1, "rgba(0, 0, 0, 0)");
  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.arc(x, y, radius, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function fadeSurface(ctx: CanvasRenderingContext2D, width: number, height: number, alpha: number) {
  ctx.save();
  ctx.globalCompositeOperation = "destination-out";
  ctx.fillStyle = `rgba(0, 0, 0, ${alpha})`;
  ctx.fillRect(0, 0, width, height);
  ctx.restore();
}

type WeatherCanvasEngineProps = {
  mode: ActiveWeatherMode;
  speed: WeatherSpeed;
  wipeVersion: number;
};

function WeatherCanvasEngine({ mode, speed, wipeVersion }: WeatherCanvasEngineProps) {
  const surfaceCanvasRef = useRef<HTMLCanvasElement>(null);
  const particleCanvasRef = useRef<HTMLCanvasElement>(null);
  const speedRef = useRef<WeatherSpeed>(speed);
  const wipeHandlerRef = useRef<(() => void) | null>(null);
  const mountedWipeVersionRef = useRef(wipeVersion);

  useEffect(() => {
    speedRef.current = speed;
  }, [speed]);

  useEffect(() => {
    if (wipeVersion !== mountedWipeVersionRef.current) {
      mountedWipeVersionRef.current = wipeVersion;
      wipeHandlerRef.current?.();
    }
  }, [wipeVersion]);

  useEffect(() => {
    const surfaceCanvas = surfaceCanvasRef.current;
    const particleCanvas = particleCanvasRef.current;
    if (!surfaceCanvas || !particleCanvas) return;

    const surfaceCtx = surfaceCanvas.getContext("2d");
    const particleCtx = particleCanvas.getContext("2d");
    if (!surfaceCtx || !particleCtx) return;

    const listeners = new AbortController();
    const { signal } = listeners;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = clampDpr(window.devicePixelRatio || 1);
    let theme: Theme = readDocumentTheme();
    let themeFadeRemaining = 0;

    // Mode-scoped particle pools
    let rainDrops: RainStreak[] = [];
    let rainRunners: RainRunner[] = [];
    let snowFlakes: Snowflake[] = [];
    let icePuffs: IceDustPuff[] = [];
    let autumnLeaves: AutumnLeaf[] = [];
    let settledLeaves: SettledLeaf[] = [];
    let settledDirty = false;
    const frostGrid = new Float32Array(FROST_GRID_COLS * FROST_GRID_ROWS);
    const leafPaths = mode === "autumn" ? createLeafPaths() : null;

    let rainMistAccum = 0;
    let rainDropAccum = 0;
    let rainRunnerAccum = 0;
    let rainDecayAccum = 0;
    let snowFrostAccum = 0;
    let snowDecayAccum = 0;

    let lastPointer: { x: number; y: number; time: number } | null = null;
    let frameId = 0;
    let prevTime = 0;
    let elapsed = 0;

    function configureCanvas(canvas: HTMLCanvasElement, ctx: CanvasRenderingContext2D, preserve: boolean) {
      let snapshot: HTMLCanvasElement | null = null;
      if (preserve && canvas.width > 0 && canvas.height > 0) {
        snapshot = document.createElement("canvas");
        snapshot.width = canvas.width;
        snapshot.height = canvas.height;
        snapshot.getContext("2d")?.drawImage(canvas, 0, 0);
      }

      canvas.width = Math.max(1, Math.round(width * dpr));
      canvas.height = Math.max(1, Math.round(height * dpr));
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);

      if (snapshot) {
        ctx.save();
        ctx.setTransform(1, 0, 0, 1, 0, 0);
        ctx.drawImage(snapshot, 0, 0);
        ctx.restore();
      }
    }

    function makeRainStreak(initial: boolean): RainStreak {
      const depth = Math.random();
      return {
        x: Math.random() * (width + 240) - 120,
        y: initial ? Math.random() * height : -40 - Math.random() * 120,
        length: 11 + depth * 20,
        speed: 520 + depth * 520,
        depth,
        alpha: 0.16 + depth * 0.24,
      };
    }

    function makeSnowflake(initial: boolean): Snowflake {
      const size = 1.5 + Math.random() * 2.5;
      return {
        x: Math.random() * width,
        y: initial ? Math.random() * height : -10 - Math.random() * 80,
        size,
        vy: 24 + size * 11 + Math.random() * 14,
        swayAmp: 12 + Math.random() * 26,
        swayFreq: 0.7 + Math.random() * 1.2,
        phase: Math.random() * Math.PI * 2,
        alpha: 0.42 + Math.random() * 0.42,
        crisp: Math.random() < 0.45,
      };
    }

    function makeAutumnLeaf(initial: boolean): AutumnLeaf {
      return {
        x: Math.random() * width,
        y: initial ? Math.random() * height : -24 - Math.random() * 120,
        vx: (Math.random() - 0.5) * 20,
        vy: 34 + Math.random() * 34,
        size: 6 + Math.random() * 5.5,
        angle: Math.random() * Math.PI * 2,
        spin: (Math.random() - 0.5) * 1.8,
        swayAmp: 24 + Math.random() * 34,
        swayFreq: 0.75 + Math.random() * 0.9,
        phase: Math.random() * Math.PI * 2,
        tumblePhase: Math.random() * Math.PI * 2,
        tumbleSpeed: 1.6 + Math.random() * 2.2,
        color: AUTUMN_COLORS[Math.floor(Math.random() * AUTUMN_COLORS.length)],
        alpha: 0.58 + Math.random() * 0.24,
        shape: Math.random() < 0.52 ? 0 : 1,
      };
    }

    function seedParticles() {
      const budget = getParticleBudget(mode, width);
      if (mode === "rain") {
        rainDrops = Array.from({ length: budget }, () => makeRainStreak(true));
      } else if (mode === "snow") {
        snowFlakes = Array.from({ length: budget }, () => makeSnowflake(true));
      } else {
        autumnLeaves = Array.from({ length: budget }, () => makeAutumnLeaf(true));
      }
    }

    function frostCellIndex(x: number, y: number): number {
      const col = Math.max(0, Math.min(FROST_GRID_COLS - 1, Math.floor((x / width) * FROST_GRID_COLS)));
      const row = Math.max(0, Math.min(FROST_GRID_ROWS - 1, Math.floor((y / height) * FROST_GRID_ROWS)));
      return row * FROST_GRID_COLS + col;
    }

    function addFrostGrain(x: number, y: number, size: number, alpha: number) {
      if (!surfaceCtx) return;
      drawFrostSpeck(surfaceCtx, x, y, size, theme, alpha);
      const idx = frostCellIndex(x, y);
      frostGrid[idx] = Math.min(1, frostGrid[idx] + 0.09);
    }

    function seedInitialSurface() {
      if (!surfaceCtx) return;
      const scale = width < 768 ? 0.5 : 1;
      if (mode === "rain") {
        // Gentle initial sheen and sparse edge droplets so wiping works right away.
        const mistCount = Math.round(24 * scale);
        for (let i = 0; i < mistCount; i++) {
          const x = sampleEdgeBiasedX(width, Math.random);
          const y = Math.random() * height;
          drawMistPatch(surfaceCtx, x, y, 80 + Math.random() * 110, theme, 1.35);
        }
        const dropletCount = Math.round(64 * scale);
        for (let i = 0; i < dropletCount; i++) {
          const x = sampleEdgeBiasedX(width, Math.random);
          const y = Math.random() * height;
          drawWaterDroplet(surfaceCtx, x, y, 1.15 + Math.random() * 2.0, theme);
        }
      } else if (mode === "snow") {
        const edgeSpecks = Math.round(220 * scale);
        for (let i = 0; i < edgeSpecks; i++) {
          const bottomBias = Math.random() < 0.44;
          const x = bottomBias ? Math.random() * width : sampleEdgeBiasedX(width, Math.random);
          const y = bottomBias ? height - Math.pow(Math.random(), 2.1) * 140 : Math.random() * height;
          addFrostGrain(x, y, 1.1 + Math.random() * 1.6, 0.22 + Math.random() * 0.24);
        }
      } else {
        const initialSettled = Math.round(6 * scale);
        for (let i = 0; i < initialSettled; i++) {
          settledLeaves.push({
            x: 24 + Math.random() * Math.max(40, width - 48),
            y: height - 6 - Math.random() * 12,
            size: 6 + Math.random() * 5,
            angle: Math.random() * Math.PI * 2,
            color: AUTUMN_COLORS[Math.floor(Math.random() * AUTUMN_COLORS.length)],
            alpha: 0.62 + Math.random() * 0.2,
            shape: Math.random() < 0.52 ? 0 : 1,
            age: Math.random() * 2,
            maxAge: 7 + Math.random() * 4,
          });
        }
        settledDirty = true;
        renderSettledLeaves();
      }
    }

    function clearSurfaceNow() {
      if (!surfaceCtx) return;
      surfaceCtx.clearRect(0, 0, width, height);
      rainRunners = [];
      settledLeaves = [];
      settledDirty = false;
      frostGrid.fill(0);
    }

    function renderSettledLeaves() {
      if (!surfaceCtx || !leafPaths) return;
      surfaceCtx.clearRect(0, 0, width, height);
      for (const leaf of settledLeaves) {
        const fadeStart = leaf.maxAge - 2.4;
        const fade = leaf.age > fadeStart ? Math.max(0, 1 - (leaf.age - fadeStart) / 2.4) : 1;
        drawLeaf(
          surfaceCtx,
          leafPaths,
          leaf.x,
          leaf.y,
          leaf.size,
          leaf.angle,
          0.72,
          leaf.color,
          leaf.alpha * fade,
          leaf.shape,
        );
      }
      settledDirty = false;
    }

    function resize(preserveSurface: boolean) {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = clampDpr(window.devicePixelRatio || 1);
      configureCanvas(surfaceCanvas!, surfaceCtx!, preserveSurface && mode !== "autumn");
      configureCanvas(particleCanvas!, particleCtx!, false);

      const budget = getParticleBudget(mode, width);
      if (mode === "rain") {
        while (rainDrops.length < budget) rainDrops.push(makeRainStreak(true));
        if (rainDrops.length > budget) rainDrops.length = budget;
      } else if (mode === "snow") {
        while (snowFlakes.length < budget) snowFlakes.push(makeSnowflake(true));
        if (snowFlakes.length > budget) snowFlakes.length = budget;
      } else {
        while (autumnLeaves.length < budget) autumnLeaves.push(makeAutumnLeaf(true));
        if (autumnLeaves.length > budget) autumnLeaves.length = budget;
        settledLeaves = settledLeaves.map((leaf) => ({
          ...leaf,
          x: Math.min(leaf.x, Math.max(12, width - 12)),
          y: Math.min(leaf.y, height - 6),
        }));
        settledDirty = true;
      }
    }

    function handlePointerMove(event: PointerEvent) {
      // Do not wipe behind open modal dialogs (File Explorer or Cmd+K).
      if (document.querySelector("dialog[open]")) {
        lastPointer = null;
        return;
      }

      const x = event.clientX;
      const y = event.clientY;
      const now = performance.now();

      if (!lastPointer) {
        lastPointer = { x, y, time: now };
        return;
      }

      const dtSec = Math.max((now - lastPointer.time) / 1000, 0.008);
      const dx = x - lastPointer.x;
      const dy = y - lastPointer.y;
      const dist = Math.hypot(dx, dy);
      if (dist < 1.5) return;

      const vx = dx / dtSec;
      const vy = dy / dtSec;
      const prevX = lastPointer.x;
      const prevY = lastPointer.y;
      lastPointer = { x, y, time: now };

      if (mode === "rain" && surfaceCtx) {
        const radius = 52;
        const points = interpolateWipeSegment(prevX, prevY, x, y, 11);
        for (const pt of points) {
          wipeCircle(surfaceCtx, pt.x, pt.y, radius);
        }
        // Clear any sliding droplets caught along the wiped stroke.
        if (rainRunners.length > 0) {
          rainRunners = rainRunners.filter((runner) => Math.hypot(runner.x - x, runner.y - y) > radius);
        }
        return;
      }

      if (mode === "snow" && surfaceCtx) {
        const radius = 58;
        const points = interpolateWipeSegment(prevX, prevY, x, y, 12);
        let brushedFrost = 0;

        for (const pt of points) {
          wipeCircle(surfaceCtx, pt.x, pt.y, radius);
          const idx = frostCellIndex(pt.x, pt.y);
          if (frostGrid[idx] > 0.06) {
            brushedFrost += frostGrid[idx];
            frostGrid[idx] = Math.max(0, frostGrid[idx] - 0.5);
          }
        }

        const pointerSpeed = Math.hypot(vx, vy);
        if ((brushedFrost > 0.08 || pointerSpeed > 420) && icePuffs.length < 72) {
          const count = 3 + Math.floor(Math.random() * 4);
          const norm = Math.max(pointerSpeed, 1);
          const dirX = vx / norm;
          const dirY = vy / norm;
          for (let i = 0; i < count; i++) {
            const spreadAngle = (Math.random() - 0.5) * 1.4;
            const cos = Math.cos(spreadAngle);
            const sin = Math.sin(spreadAngle);
            const launch = Math.min(pointerSpeed * 0.24, 175) * (0.45 + Math.random() * 0.7);
            const pvx = (dirX * cos - dirY * sin) * launch + (Math.random() - 0.5) * 32;
            const pvy = (dirX * sin + dirY * cos) * launch - 12 + (Math.random() - 0.5) * 28;
            icePuffs.push({
              x: x + (Math.random() - 0.5) * 22,
              y: y + (Math.random() - 0.5) * 22,
              vx: pvx,
              vy: pvy,
              size: 1.2 + Math.random() * 1.8,
              life: 0,
              maxLife: 0.34 + Math.random() * 0.14,
              alpha: 0.45 + Math.random() * 0.38,
            });
          }
        }
        return;
      }

      if (mode === "autumn") {
        for (const leaf of autumnLeaves) {
          const impulse = computeWindImpulse(leaf.x, leaf.y, x, y, vx, vy, AUTUMN_WIND_RADIUS);
          if (!impulse) continue;
          leaf.vx = Math.max(-320, Math.min(320, leaf.vx + impulse.vx * 0.55));
          leaf.vy = Math.max(-220, Math.min(220, leaf.vy + impulse.vy * 0.55));
          leaf.spin = Math.max(-9, Math.min(9, leaf.spin + impulse.spin));
        }

        if (settledLeaves.length > 0) {
          const remaining: SettledLeaf[] = [];
          let liftedAny = false;
          for (const settled of settledLeaves) {
            const impulse = computeWindImpulse(settled.x, settled.y, x, y, vx, vy, AUTUMN_WIND_RADIUS);
            if (impulse) {
              liftedAny = true;
              autumnLeaves.push({
                x: settled.x,
                y: settled.y - 3,
                vx: Math.max(-280, Math.min(280, impulse.vx * 0.72)),
                vy: Math.min(-60, impulse.vy * 0.65 - 50),
                size: settled.size,
                angle: settled.angle,
                spin: impulse.spin * 1.25,
                swayAmp: 22 + Math.random() * 28,
                swayFreq: 0.9 + Math.random() * 0.8,
                phase: Math.random() * Math.PI * 2,
                tumblePhase: Math.random() * Math.PI * 2,
                tumbleSpeed: 2.2 + Math.random() * 2,
                color: settled.color,
                alpha: settled.alpha,
                shape: settled.shape,
              });
            } else {
              remaining.push(settled);
            }
          }
          if (liftedAny) {
            settledLeaves = remaining;
            settledDirty = true;
          }
        }
      }
    }

    function stepRain(dt: number, spd: number) {
      if (!surfaceCtx || !particleCtx) return;
      const dark = theme === "dark";
      const scaledDt = dt * spd;

      // Active slanted rain streaks (two depth strata)
      particleCtx.clearRect(0, 0, width, height);
      particleCtx.lineCap = "round";

      for (const drop of rainDrops) {
        const travel = drop.speed * scaledDt;
        drop.x += RAIN_SIN * travel;
        drop.y += RAIN_COS * travel;

        if (drop.y - drop.length > height || drop.x > width + 140) {
          Object.assign(drop, makeRainStreak(false));
        }

        const alpha = dark ? drop.alpha : drop.alpha * 0.9;
        particleCtx.strokeStyle = dark
          ? `rgba(212, 212, 216, ${alpha})`
          : `rgba(63, 63, 70, ${alpha})`;
        particleCtx.lineWidth = 0.65 + drop.depth * 0.65;
        particleCtx.beginPath();
        particleCtx.moveTo(drop.x, drop.y);
        particleCtx.lineTo(drop.x - RAIN_SIN * drop.length, drop.y - RAIN_COS * drop.length);
        particleCtx.stroke();
      }

      // Passive wet mist + micro glass droplets on surfaceCanvasRef
      const densityScale = width < 768 ? 0.55 : 1;
      rainMistAccum += scaledDt * 2.2 * densityScale;
      while (rainMistAccum >= 1) {
        rainMistAccum -= 1;
        const x = sampleEdgeBiasedX(width, Math.random);
        const y = Math.random() * height;
        drawMistPatch(surfaceCtx, x, y, 56 + Math.random() * 88, theme, 0.85);
      }

      rainDropAccum += scaledDt * 8.5 * densityScale;
      while (rainDropAccum >= 1) {
        rainDropAccum -= 1;
        const x = sampleEdgeBiasedX(width, Math.random);
        const y = Math.random() * height;
        drawWaterDroplet(surfaceCtx, x, y, 1.0 + Math.random() * 2.1, theme);
      }

      // Occasional sliding droplet leaving a fine wet streak
      rainRunnerAccum += scaledDt;
      if (rainRunnerAccum >= 2.2 && rainRunners.length < 2) {
        rainRunnerAccum = 0;
        rainRunners.push({
          x: sampleEdgeBiasedX(width, Math.random),
          y: 48 + Math.random() * Math.max(120, height * 0.45),
          radius: 1.7 + Math.random() * 1.1,
          vy: 28 + Math.random() * 34,
          life: 0,
          maxLife: 2.2 + Math.random() * 2.4,
          wobblePhase: Math.random() * Math.PI * 2,
        });
      }

      if (rainRunners.length > 0) {
        const alive: RainRunner[] = [];
        for (const runner of rainRunners) {
          const prevX = runner.x;
          const prevY = runner.y;
          runner.life += scaledDt;
          runner.y += runner.vy * scaledDt;
          runner.x += Math.sin(runner.life * 4.5 + runner.wobblePhase) * 9 * scaledDt;

          if (runner.life < runner.maxLife && runner.y < height - 8) {
            surfaceCtx.save();
            surfaceCtx.strokeStyle = dark ? "rgba(228, 228, 231, 0.11)" : "rgba(63, 63, 70, 0.12)";
            surfaceCtx.lineWidth = Math.max(0.7, runner.radius * 0.65);
            surfaceCtx.lineCap = "round";
            surfaceCtx.beginPath();
            surfaceCtx.moveTo(prevX, prevY);
            surfaceCtx.lineTo(runner.x, runner.y);
            surfaceCtx.stroke();
            surfaceCtx.restore();

            drawWaterDroplet(surfaceCtx, runner.x, runner.y, runner.radius, theme);
            alive.push(runner);
          }
        }
        rainRunners = alive;
      }

      // Gentle evaporation prevents mist from ever turning opaque over reading text.
      rainDecayAccum += dt;
      if (rainDecayAccum >= 0.45) {
        rainDecayAccum = 0;
        fadeSurface(surfaceCtx, width, height, 0.012);
      }
    }

    function stepSnow(dt: number, spd: number) {
      if (!surfaceCtx || !particleCtx) return;
      const dark = theme === "dark";
      const scaledDt = dt * spd;

      particleCtx.clearRect(0, 0, width, height);

      for (const flake of snowFlakes) {
        flake.y += flake.vy * scaledDt;
        flake.x += Math.sin(elapsed * flake.swayFreq + flake.phase) * flake.swayAmp * scaledDt;

        if (flake.y > height + 8) {
          // Deposit subtle frost speck near the bottom edge when a flake lands.
          if (Math.random() < 0.45) {
            addFrostGrain(
              flake.x,
              height - 1 - Math.random() * 14,
              1 + Math.random() * 1.4,
              0.2 + Math.random() * 0.22,
            );
          }
          Object.assign(flake, makeSnowflake(false));
        } else if (flake.x < -12) {
          flake.x = width + 8;
        } else if (flake.x > width + 12) {
          flake.x = -8;
        }

        const alpha = dark ? flake.alpha : flake.alpha * 0.78;
        particleCtx.fillStyle = dark
          ? `rgba(244, 244, 245, ${alpha})`
          : `rgba(113, 113, 122, ${alpha})`;

        if (flake.crisp) {
          const px = Math.round(flake.x);
          const py = Math.round(flake.y);
          const s = Math.max(2, Math.round(flake.size));
          particleCtx.fillRect(px, py, s, s);
        } else {
          particleCtx.beginPath();
          particleCtx.arc(flake.x, flake.y, flake.size * 0.5, 0, Math.PI * 2);
          particleCtx.fill();
        }
      }

      // Render cursor-brushed ice dust puffs with fast decay (~0.4s)
      if (icePuffs.length > 0) {
        const nextPuffs: IceDustPuff[] = [];
        for (const puff of icePuffs) {
          puff.life += dt;
          if (puff.life >= puff.maxLife) continue;
          const progress = puff.life / puff.maxLife;
          const drag = Math.pow(0.08, dt);
          puff.vx *= drag;
          puff.vy = puff.vy * drag + 44 * dt;
          puff.x += puff.vx * dt;
          puff.y += puff.vy * dt;

          const currentAlpha = puff.alpha * (1 - progress) * (dark ? 1 : 0.85);
          particleCtx.fillStyle = dark
            ? `rgba(244, 244, 245, ${currentAlpha})`
            : `rgba(113, 113, 122, ${currentAlpha})`;
          const s = Math.max(1.2, puff.size * (1 - progress * 0.35));
          particleCtx.fillRect(Math.round(puff.x), Math.round(puff.y), Math.ceil(s), Math.ceil(s));
          nextPuffs.push(puff);
        }
        icePuffs = nextPuffs;
      }

      // Passive granular frost accumulation biased toward edges and bottom border
      const densityScale = width < 768 ? 0.55 : 1;
      snowFrostAccum += scaledDt * 30 * densityScale;
      while (snowFrostAccum >= 1) {
        snowFrostAccum -= 1;
        const bottomEdge = Math.random() < 0.4;
        const x = bottomEdge ? Math.random() * width : sampleEdgeBiasedX(width, Math.random);
        const y = bottomEdge ? height - Math.pow(Math.random(), 2.3) * 120 : Math.random() * height;
        addFrostGrain(x, y, 1.1 + Math.random() * 1.6, 0.22 + Math.random() * 0.24);
      }

      // Slow sublimation keeps frost delicate rather than solid white/grey.
      snowDecayAccum += dt;
      if (snowDecayAccum >= 0.55) {
        snowDecayAccum = 0;
        fadeSurface(surfaceCtx, width, height, 0.009);
        for (let i = 0; i < frostGrid.length; i++) {
          frostGrid[i] *= 0.985;
        }
      }
    }

    function stepAutumn(dt: number, spd: number) {
      if (!surfaceCtx || !particleCtx || !leafPaths) return;
      const scaledDt = dt * spd;
      const budget = getParticleBudget("autumn", width);

      particleCtx.clearRect(0, 0, width, height);

      const nextActive: AutumnLeaf[] = [];
      for (const leaf of autumnLeaves) {
        const sway = Math.sin(elapsed * leaf.swayFreq + leaf.phase) * leaf.swayAmp;
        leaf.vx *= Math.pow(0.28, dt);
        // Relax vertical velocity smoothly back toward terminal fall speed after wind lift.
        const targetVy = 36 + leaf.size * 2.4;
        leaf.vy += (targetVy - leaf.vy) * Math.min(1, dt * 1.9);
        leaf.spin *= Math.pow(0.45, dt);
        if (Math.abs(leaf.spin) < 0.35) leaf.spin += (leaf.phase > Math.PI ? 0.25 : -0.25) * dt;

        leaf.x += (leaf.vx + sway) * scaledDt;
        leaf.y += leaf.vy * scaledDt;
        leaf.angle += leaf.spin * scaledDt;
        leaf.tumblePhase += leaf.tumbleSpeed * scaledDt;

        if (leaf.y >= height - 10) {
          // Settle a portion of leaves along the bottom edge, capped at MAX_SETTLED_LEAVES.
          if (Math.random() < 0.36 && leaf.x > 16 && leaf.x < width - 16) {
            if (settledLeaves.length >= MAX_SETTLED_LEAVES) {
              settledLeaves.shift();
            }
            settledLeaves.push({
              x: leaf.x,
              y: height - 5 - Math.random() * 12,
              size: leaf.size,
              angle: leaf.angle,
              color: leaf.color,
              alpha: leaf.alpha * 0.88,
              shape: leaf.shape,
              age: 0,
              maxAge: 6 + Math.random() * 4.5,
            });
            settledDirty = true;
          }

          // Recycle only up to the target budget so wind-lifted settled leaves don't grow the pool forever.
          if (nextActive.length < budget) {
            nextActive.push(makeAutumnLeaf(false));
          }
          continue;
        }

        if (leaf.x < -40) leaf.x = width + 30;
        else if (leaf.x > width + 40) leaf.x = -30;

        const scaleY = 0.34 + 0.66 * Math.abs(Math.cos(leaf.tumblePhase));
        drawLeaf(
          particleCtx,
          leafPaths,
          leaf.x,
          leaf.y,
          leaf.size,
          leaf.angle,
          scaleY,
          leaf.color,
          leaf.alpha,
          leaf.shape,
        );
        nextActive.push(leaf);
      }
      while (nextActive.length < budget) nextActive.push(makeAutumnLeaf(false));
      autumnLeaves = nextActive;

      // Age and gently fade settled bottom leaves on surfaceCanvasRef
      if (settledLeaves.length > 0) {
        const aliveSettled: SettledLeaf[] = [];
        for (const leaf of settledLeaves) {
          leaf.age += dt;
          if (leaf.age < leaf.maxAge) {
            aliveSettled.push(leaf);
            if (leaf.age > leaf.maxAge - 2.5) settledDirty = true;
          } else {
            settledDirty = true;
          }
        }
        settledLeaves = aliveSettled;
      }

      if (settledDirty) {
        renderSettledLeaves();
      }
    }

    function tick(now: number) {
      if (document.hidden) {
        frameId = 0;
        return;
      }
      const dt = prevTime ? Math.min((now - prevTime) / 1000, 0.05) : 0.016;
      prevTime = now;
      const spd = speedRef.current;
      elapsed += dt * spd;

      if (themeFadeRemaining > 0 && surfaceCtx && mode !== "autumn") {
        themeFadeRemaining = Math.max(0, themeFadeRemaining - dt);
        fadeSurface(surfaceCtx, width, height, Math.min(0.45, dt * 7.5));
        if (themeFadeRemaining === 0) {
          surfaceCtx.clearRect(0, 0, width, height);
          frostGrid.fill(0);
          rainRunners = [];
        }
      }

      if (mode === "rain") stepRain(dt, spd);
      else if (mode === "snow") stepSnow(dt, spd);
      else stepAutumn(dt, spd);

      frameId = requestAnimationFrame(tick);
    }

    function startLoop() {
      if (frameId || document.hidden) return;
      prevTime = 0;
      frameId = requestAnimationFrame(tick);
    }

    function onVisibilityChange() {
      if (document.hidden) {
        cancelAnimationFrame(frameId);
        frameId = 0;
      } else {
        startLoop();
      }
    }

    const themeObserver = new MutationObserver(() => {
      const nextTheme = readDocumentTheme();
      if (nextTheme === theme) return;
      theme = nextTheme;
      // Softly dissolve previous-theme mist/frost so new surface particles match the new background.
      if (mode !== "autumn") {
        themeFadeRemaining = 0.24;
      }
    });
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme"],
    });

    wipeHandlerRef.current = clearSurfaceNow;

    resize(false);
    seedParticles();
    seedInitialSurface();
    startLoop();

    window.addEventListener("pointermove", handlePointerMove, { passive: true, signal });
    window.addEventListener("resize", () => resize(true), { passive: true, signal });
    document.addEventListener("visibilitychange", onVisibilityChange, { signal });

    return () => {
      wipeHandlerRef.current = null;
      cancelAnimationFrame(frameId);
      themeObserver.disconnect();
      listeners.abort();
      surfaceCtx.clearRect(0, 0, width, height);
      particleCtx.clearRect(0, 0, width, height);
    };
  }, [mode]);

  return (
    <div
      aria-hidden="true"
      data-weather-overlay={mode}
      className="pointer-events-none fixed inset-0 z-40 overflow-hidden"
    >
      <canvas ref={surfaceCanvasRef} data-weather-layer="surface" className="pointer-events-none absolute inset-0" />
      <canvas ref={particleCanvasRef} data-weather-layer="particles" className="pointer-events-none absolute inset-0" />
    </div>
  );
}

/** Keying by mode guarantees a clean canvas reset and listener teardown on every mode switch. */
export function WeatherCanvasOverlay(props: WeatherCanvasEngineProps) {
  return <WeatherCanvasEngine key={props.mode} {...props} />;
}
