export type NoteSection = {
  heading: string;
  body: string[];
};

export type EngineeringNote = {
  slug: string;
  title: string;
  topic: string;
  publishedAt: string;
  relatedProjectSlug: string;
  summary: string;
  sections: NoteSection[];
};

export const notes: EngineeringNote[] = [
  {
    slug: "pmtiles-maplibre-lintara",
    title: "Serving the Lintara basemap from one PMTiles file",
    topic: "Maps · Static hosting",
    publishedAt: "2026-12",
    relatedProjectSlug: "lintara",
    summary:
      "Why Lintara pairs Protomaps PMTiles with MapLibre GL JS instead of running a tile server, and how static map geometry stays decoupled from live crowd data.",
    sections: [
      {
        heading: "Why skip a live tile server",
        body: [
          "Most interactive transit maps start with a hosted tile API or a self-managed tile server backed by PostGIS. Hosted APIs introduce per-load billing limits, while a self-hosted tile stack adds a database and renderer to monitor even when the underlying road and rail map barely changes.",
          "Lintara only needs Greater Jakarta (Jabodetabek) coverage. Because the geographic bounding box is fixed and basemap geometry changes much more slowly than train schedules or station crowding, pre-building the basemap into a static archive removes an entire server layer.",
        ],
      },
      {
        heading: "How PMTiles and MapLibre GL JS fetch tiles",
        body: [
          "Protomaps PMTiles packs a vector tile pyramid into a single file ordered along a Hilbert curve, with a small header and directory index at the front. In the browser, MapLibre GL JS uses the PMTiles protocol to issue HTTP Range requests for the exact byte slices needed by the current viewport and zoom level.",
          "Any static host or CDN that honors HTTP Range requests can serve the archive without custom application logic. The browser caches individual tile ranges naturally while panning across KRL Commuter Line, MRT Jakarta, and LRT Jabodebek corridors.",
        ],
      },
      {
        heading: "Keeping static geometry away from volatile state",
        body: [
          "Splitting basemap rendering from application data keeps the dynamic backend focused. Next.js routes read structured station records and timetables from Neon PostgreSQL through Drizzle ORM (84 KRL, 13 MRT Jakarta, and 18 LRT Jabodebek stations), while Upstash Redis holds short-lived crowd state that expires automatically.",
          "The main trade-off is update granularity. Editing a single street or newly opened station footprint requires regenerating and republishing the PMTiles archive rather than running an in-place SQL update. For a regional commuter map, that rebuild cycle is simpler than maintaining a live tile pipeline.",
        ],
      },
    ],
  },
  {
    slug: "sqli-idor-finpro-kemjar",
    title: "Isolating SQL injection and IDOR in Finpro Kemjar",
    topic: "Web security · Lab notes",
    publishedAt: "2026-12",
    relatedProjectSlug: "finpro-kemjar",
    summary:
      "How Finpro Kemjar places three intentionally vulnerable Next.js route handlers beside one parameterized endpoint on SQLite so SQL injection and IDOR demos stay repeatable.",
    sections: [
      {
        heading: "Keeping a security demo reproducible",
        body: [
          "Live security walkthroughs break quickly when test accounts disappear or an external database falls out of sync. For our Network Security (Keamanan Jaringan) final project, we backed Next.js 16 route handlers with better-sqlite3 and seeded 21 test accounts (one admin and 20 students) automatically on first access.",
          "On serverless hosting, the local SQLite file resets across cold starts. What would be a drawback for a production portal becomes useful for a classroom target: every demo run returns to a known set of test records with zero manual cleanup.",
        ],
      },
      {
        heading: "Separating query flaws from broken authorization",
        body: [
          "SQL injection and IDOR are often demonstrated together, yet they fail at different layers. On /api/login and /api/search, concatenating user input directly into SQL strings lets crafted payloads rewrite query structure for login bypass, error-based leaks, and UNION-based data extraction.",
          "On /api/profile, the defect sits in access control rather than SQL syntax. The handler accepts a client-supplied identifier without checking whether the authenticated session owns that record, exposing horizontal IDOR across student accounts and vertical IDOR toward admin-scoped data.",
        ],
      },
      {
        heading: "Reading the fix beside the flaw",
        body: [
          "We kept /api/register parameterized inside the same codebase so anyone reading the repository can compare prepared statements directly against string-interpolated queries. Parameterization binds user input strictly as values so SQL parsers cannot treat input as commands.",
          "Stopping IDOR takes a separate check: derive the actor from a verified server-side session and enforce ownership or role checks before returning or mutating a record. The patched branch does both. Login and search bind their input, the session cookie carries an HMAC signature, and /api/profile answers 403 when the requested ID belongs to another account.",
          "Diagnostic aids in Finpro Kemjar, such as printing executed queries and raw SQLite errors on login, belong strictly inside an isolated lab and must never ship in production.",
        ],
      },
    ],
  },
];
