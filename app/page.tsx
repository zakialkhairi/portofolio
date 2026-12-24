const glyphs: Record<string, readonly string[]> = {
  Z: ["####", "...#", "..#.", ".#..", "#...", "####"],
  A: [".##.", "#ss#", "#ss#", "####", "#ss#", "#ss#"],
  K: ["#..#", "#.#.", "##..", "##..", "#.#.", "#..#"],
  I: ["####", ".##.", ".##.", ".##.", ".##.", "####"],
};

type Tone = "muted" | "bright";
type Fill = "muted" | "bright" | "shadowMuted" | "shadowBright";

const letters: { char: string; x: number; tone: Tone }[] = [
  { char: "Z", x: 0, tone: "muted" },
  { char: "A", x: 5, tone: "muted" },
  { char: "K", x: 10, tone: "bright" },
  { char: "I", x: 15, tone: "bright" },
];

const fillClass: Record<Fill, string> = {
  muted: "wm-muted",
  bright: "wm-bright",
  shadowMuted: "wm-shadow-muted",
  shadowBright: "wm-shadow-bright",
};

const fills: Fill[] = ["muted", "bright", "shadowMuted", "shadowBright"];

function buildWordmark() {
  const paths: Record<Fill, string[]> = {
    muted: [],
    bright: [],
    shadowMuted: [],
    shadowBright: [],
  };

  for (const { char, x, tone } of letters) {
    glyphs[char].forEach((row, y) => {
      Array.from(row).forEach((cell, col) => {
        if (cell === ".") return;
        const fill: Fill =
          cell === "#"
            ? tone
            : tone === "muted"
              ? "shadowMuted"
              : "shadowBright";
        paths[fill].push(`M${x + col} ${y + 1}h1v1h-1z`);
      });
    });
  }

  return paths;
}

const wordmarkPaths = buildWordmark();

function Wordmark() {
  return (
    <svg viewBox="0 0 19 8" aria-hidden="true" focusable="false" shapeRendering="crispEdges">
      {fills.map((fill) => {
        const d = wordmarkPaths[fill].join("");
        return d ? <path key={fill} className={fillClass[fill]} d={d} /> : null;
      })}
    </svg>
  );
}

export default function Home() {
  return (
    <main className="maintenance">
      <header className="maintenance-bar">
        <span className="maintenance-path">~/zakialkhairi</span>
        <span className="maintenance-badge">
          <span className="maintenance-dot" aria-hidden="true" />
          Under Maintenance
        </span>
      </header>

      <section className="maintenance-stage">
        <h1 className="sr-only">Muhammad Zaki Al Khairi — Website under maintenance</h1>

        <div className="maintenance-wordmark">
          <Wordmark />
        </div>

        <p className="maintenance-tagline">Something new is being built.</p>
        <p className="maintenance-copy">
          The portfolio is getting a full redesign — sharper, faster, and worth the wait. Check
          back soon.
        </p>

        <div className="maintenance-terminal" aria-hidden="true">
          <div className="maintenance-terminal-line">
            <span className="maintenance-prompt">$</span>
            <span>rebuilding portfolio</span>
            <span className="maintenance-cursor" />
          </div>
          <div className="maintenance-progress">
            <span />
          </div>
        </div>
      </section>

      <footer className="maintenance-footer">
        <span>Muhammad Zaki Al Khairi</span>
        <span>© 2026</span>
      </footer>
    </main>
  );
}
