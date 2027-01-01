import type { StaticImageData } from "next/image";
import ccnaItn from "@/images/certificates/CCNAITN.png";
import ccnaSrwe from "@/images/certificates/CCNASRWE.png";
import redhatRh104 from "@/images/certificates/RH-LINUX-FUNDAMENTAL.png";
import avatarPixel from "@/images/profile/zakialkhairi-8bit.png";
import avatarReal from "@/images/profile/zakialkhairi.jpeg";
import bitonicSorting from "@/images/projects/16-bitonic-sorting.png";
import fast from "@/images/projects/fast.png";
import isThereAnyone from "@/images/projects/is-there-anyone.png";
import lintara from "@/images/projects/lntara.png";
import ntd from "@/images/projects/ntd.png";
import smartDoorLock from "@/images/projects/smart-door-lock.jpeg";
import solarTracker from "@/images/projects/solar-tracker.jpeg";
import drizzle from "@/images/stacks/backend-data/drizzle.png";
import express from "@/images/stacks/backend-data/express.png";
import mysql from "@/images/stacks/backend-data/mysql.png";
import nodejs from "@/images/stacks/backend-data/nodejs.png";
import postgresql from "@/images/stacks/backend-data/postgresql.png";
import postman from "@/images/stacks/backend-data/postman.png";
import redis from "@/images/stacks/backend-data/redis-upstash.png";
import sqlite from "@/images/stacks/backend-data/sqlite.png";
import figma from "@/images/stacks/frontend-ui/figma.png";
import maplibre from "@/images/stacks/frontend-ui/maplibre.svg";
import nextjs from "@/images/stacks/frontend-ui/nextjs.png";
import react from "@/images/stacks/frontend-ui/react.png";
import tailwind from "@/images/stacks/frontend-ui/tailwind-css.png";
import c from "@/images/stacks/languages/c.png";
import cpp from "@/images/stacks/languages/cpp.png";
import java from "@/images/stacks/languages/java.png";
import javascript from "@/images/stacks/languages/javascript.png";
import python from "@/images/stacks/languages/python.png";
import typescript from "@/images/stacks/languages/typescript.png";
import arduino from "@/images/stacks/system-network-iot/arduino.png";
import docker from "@/images/stacks/system-network-iot/docker.png";
import kali from "@/images/stacks/system-network-iot/kali.png";
import netlify from "@/images/stacks/system-network-iot/netlify.png";
import ubuntu from "@/images/stacks/system-network-iot/ubuntu.png";
import vercel from "@/images/stacks/system-network-iot/vercel.png";
import chatgpt from "@/images/stacks/tooling-security/chatgpt.png";
import claude from "@/images/stacks/tooling-security/claude.png";
import gemini from "@/images/stacks/tooling-security/gemini.png";
import git from "@/images/stacks/tooling-security/git.png";
import github from "@/images/stacks/tooling-security/github.png";
import t3 from "@/images/stacks/tooling-security/t3.png";

/** A missing key is fine: the site then shows an icon instead. How to swap: src/images/README.md */
type ImageMap = Record<string, StaticImageData | undefined>;

/** Profile avatars used by the Hero auto-switcher. */
export const AVATAR_REAL: StaticImageData = avatarReal;
export const AVATAR_PIXEL: StaticImageData = avatarPixel;

/** Keyed by project slug. */
export const PROJECT_IMAGES: ImageMap = {
  lintara,
  "esp32-smart-solar-tracker": solarTracker,
  ntd,
};

/** Keyed by lab id. */
export const LAB_IMAGES: ImageMap = {
  "smart-door-lock": smartDoorLock,
  "16-bitonic-sorting": bitonicSorting,
  "is-there-anyone": isThereAnyone,
  fast,
};

/** Keyed by certification id. */
export const CERTIFICATE_IMAGES: ImageMap = {
  "ccna-srwe": ccnaSrwe,
  "ccna-itn": ccnaItn,
  "redhat-rh104": redhatRh104,
};

/** Keyed by item name in the stack list of projects.ts. */
export const STACK_ICONS: ImageMap = {
  TypeScript: typescript,
  JavaScript: javascript,
  Python: python,
  C: c,
  "C++": cpp,
  Java: java,
  "Next.js": nextjs,
  React: react,
  "Tailwind CSS": tailwind,
  "MapLibre GL JS": maplibre,
  Figma: figma,
  "Node.js": nodejs,
  "Express.js": express,
  PostgreSQL: postgresql,
  MySQL: mysql,
  SQLite: sqlite,
  "Redis (Upstash)": redis,
  "Drizzle ORM": drizzle,
  Postman: postman,
  Ubuntu: ubuntu,
  "Kali Linux": kali,
  Docker: docker,
  Arduino: arduino,
  Vercel: vercel,
  Netlify: netlify,
  Git: git,
  GitHub: github,
  ChatGPT: chatgpt,
  Claude: claude,
  Gemini: gemini,
  "T3 Code": t3,
};
