// Width-matched alphabetic pools keep scrambled text close to original line widths in proportional fonts.
const UPPER_NARROW = "IJLT";
const UPPER_WIDE = "MWNHK";
const UPPER_REGULAR = "ABCDEFGHKLNPQRSTUVXYZ";

const LOWER_NARROW = "iljrtf";
const LOWER_WIDE = "mwnhku";
const LOWER_REGULAR = "acdeghknopqsuvxyz";
const DIGITS = "0123456789";

export function poolForChar(char: string): string | null {
  if (char >= "A" && char <= "Z") {
    if (char === "I" || char === "J") return UPPER_NARROW;
    if (char === "M" || char === "W") return UPPER_WIDE;
    return UPPER_REGULAR;
  }
  if (char >= "a" && char <= "z") {
    if (char === "i" || char === "l" || char === "j" || char === "r" || char === "t" || char === "f") {
      return LOWER_NARROW;
    }
    if (char === "m" || char === "w") return LOWER_WIDE;
    return LOWER_REGULAR;
  }
  if (char >= "0" && char <= "9") return DIGITS;
  return null;
}

function pickGlyph(pool: string, avoidTarget: string, avoidPrevious: string, random: () => number): string {
  const candidates = pool
    .split("")
    .filter((glyph) => glyph !== avoidTarget && glyph !== avoidPrevious);
  const source = candidates.length > 0 ? candidates : pool.split("").filter((glyph) => glyph !== avoidTarget);
  const list = source.length > 0 ? source : [avoidTarget];
  const index = Math.min(list.length - 1, Math.floor(random() * list.length));
  return list[index];
}

/**
 * Generates one left-to-right cipher decode frame for `text` at normalized `progress` in [0, 1].
 * Preserves spaces, punctuation (such as commas), letter case, and glyph width buckets.
 */
export function buildScrambleFrame(
  text: string,
  progress: number,
  previousFrame = "",
  random: () => number = Math.random,
): string {
  if (progress >= 1 || text.length === 0) return text;

  const clamped = Math.max(0, Math.min(1, progress));
  // Mild ease-out locks opening letters promptly and lets the tail settle cleanly.
  const eased = 1 - Math.pow(1 - clamped, 1.6);
  const resolvedCount = Math.floor(eased * text.length);

  let output = "";
  for (let i = 0; i < text.length; i += 1) {
    const target = text[i];
    if (i < resolvedCount) {
      output += target;
      continue;
    }

    const pool = poolForChar(target);
    if (!pool) {
      output += target;
      continue;
    }

    output += pickGlyph(pool, target, previousFrame[i] ?? "", random);
  }

  return output;
}
