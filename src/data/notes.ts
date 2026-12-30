export type NoteSpec = {
  label: string;
  detail: string;
};

export type NoteSection = {
  heading: string;
  body: string[];
  specs?: NoteSpec[];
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
    slug: "pmtiles-maplibre-transit-maps",
    title: "Serving Low-Latency Vector Transit Maps with Protomaps (PMTiles) and MapLibre GL JS",
    topic: "Maps · Static Vector Tiles",
    publishedAt: "2026-12",
    relatedProjectSlug: "lintara",
    summary:
      "How Lintara renders Greater Jakarta rail corridors directly from a single static PMTiles archive in MapLibre GL JS while keeping schedules in Neon PostgreSQL and crowd state in Upstash Redis.",
    sections: [
      {
        heading: "Why skip a live tile server",
        body: [
          "Most interactive transit maps default to either a commercial vector tile API or a self-hosted tile server backed by PostGIS. Metered APIs tie map panning directly to per-request quotas, while a self-managed tile stack adds a database, renderer, and cache layer to keep alive even though street and rail geometry changes infrequently.",
          "Lintara targets a bounded geographic region: Greater Jakarta (Jabodetabek). Because the bounding box is fixed and the basemap changes far more slowly than daily train timetables or station crowding, pre-building the basemap into a single static archive removes an entire server tier from the deployment.",
        ],
      },
      {
        heading: "HTTP Range reads with PMTiles and MapLibre GL JS",
        body: [
          "Protomaps PMTiles packs a vector tile pyramid into one static file ordered along a Hilbert curve, with a compact header and directory index at the front. Inside the browser, MapLibre GL JS registers the PMTiles protocol handler and fetches only the exact byte ranges required for the active viewport and zoom level via standard HTTP Range requests.",
          "Any static host or CDN that honors Range requests can serve the archive with zero custom backend code. As commuters pan along KRL Commuter Line, MRT Jakarta, and LRT Jabodebek corridors, the browser reuses cached tile ranges instead of pulling a whole regional payload upfront.",
        ],
        specs: [
          {
            label: "Archive format",
            detail: "Single static PMTiles file with Hilbert-ordered vector tiles and a front directory index.",
          },
          {
            label: "Client transport",
            detail: "MapLibre GL JS + PMTiles protocol handler issuing HTTP Range requests per viewport tile.",
          },
          {
            label: "Transfer",
            detail: "Opening the KRL map on a desktop screen reads about 390 KB of the 25 MB archive in five requests (live site, December 2026).",
          },
          {
            label: "Rail coverage",
            detail: "115 stations across five KRL Commuter Line routes (84), MRT Jakarta (13), and LRT Jabodebek (18).",
          },
        ],
      },
      {
        heading: "Decoupling static geometry from live application state",
        body: [
          "Keeping the basemap static simplifies the dynamic backend by matching each storage engine to its actual write frequency. Next.js App Router endpoints query structured line, station, and schedule records from Neon PostgreSQL through Drizzle ORM, while Upstash Redis holds short-lived crowd-density signals that expire automatically via TTL.",
          "Because crowd markers and station popups sit in client overlay layers above the vector basemap, updating crowd state never invalidates or regenerates cached map tiles. The dark-first basemap keeps road labels quiet so colored transit corridors and station indicators remain legible, with an optional light theme added in v2.3.",
        ],
      },
      {
        heading: "Operational trade-offs",
        body: [
          "The main trade-off is update granularity. When a new station footprint opens or street geometry shifts, updating the basemap means rebuilding and republishing the PMTiles archive rather than running an in-place SQL update against a live PostGIS instance.",
          "For a solo Greater Jakarta commuter tool, that manual rebuild cycle is much cheaper to operate than a persistent tile server. Keeping Architecture Decision Records for map sidebar, mode hub, and theme changes also ensures style updates stay traceable alongside archive rebuilds.",
        ],
      },
    ],
  },
  {
    slug: "esp32-dual-core-freertos-solar-bms",
    title: "Separating Real-Time Sensor Loops from Wi-Fi Stalls on Dual-Core ESP32 FreeRTOS",
    topic: "Embedded · FreeRTOS SMP",
    publishedAt: "2026-12",
    relatedProjectSlug: "esp32-smart-solar-tracker",
    summary:
      "How the ESP32 Smart Solar Tracker and BMS pins deterministic hardware tasks to Core 1, isolates Wi-Fi, MQTT, and HTTPS alerts on Core 0, and synchronizes shared peripherals with FreeRTOS queues, mutexes, and a binary semaphore.",
    sections: [
      {
        heading: "Why a single super-loop stalls under network load",
        body: [
          "Prototype microcontroller firmware often starts as one sequential loop: read voltage and current sensors, adjust the solar tracker servo, write status to an LCD, and push telemetry over Wi-Fi. That structure holds up on a bench with stable Wi-Fi, then breaks as soon as network conditions degrade.",
          "Wi-Fi reconnects, MQTT broker retries, and outbound HTTPS TLS handshakes to Discord or Telegram can block execution for long intervals. When those blocking calls share a thread with hardware polling, the SG90 servo jitters, INA219 battery readings skip intervals, and fault protection reacts late.",
        ],
      },
      {
        heading: "Partitioning Core 1 hardware loops from Core 0 networking",
        body: [
          "The ESP32 DevKit V1 provides two Xtensa cores running FreeRTOS Symmetric Multiprocessing (SMP). In our Smart Solar Tracker and BMS prototype, we split responsibilities strictly by timing sensitivity rather than by feature.",
          "Core 1 runs only deterministic hardware tasks: TaskBMS polls INA219 voltage and current sensors and watches battery limits, TaskSolarTracker reads LDR photoresistor differentials to drive the SG90 servo, and TaskDisplay refreshes the 16x2 I2C LCD. Core 0 owns the entire network stack: Wi-Fi connection recovery, MQTT telemetry publishing, and outbound HTTPS alert webhooks.",
        ],
        specs: [
          {
            label: "Core 1 tasks",
            detail: "TaskBMS (INA219 monitoring), TaskSolarTracker (LDR + SG90 servo), TaskDisplay (16x2 I2C LCD).",
          },
          {
            label: "Core 0 tasks",
            detail: "Wi-Fi management, MQTT telemetry publishing, outbound HTTPS alerts to Discord and Telegram.",
          },
          {
            label: "Inter-core queues",
            detail: "g_qTelemetry (readings to Core 0), g_qCommand (remote commands to Core 1), g_qAlert (fault payloads).",
          },
          {
            label: "Mutexes & semaphore",
            detail: "g_mtxI2C (I2C bus lock), g_mtxState (shared state guard), g_semEmergency (immediate fault signal).",
          },
        ],
      },
      {
        heading: "Synchronizing shared buses and fault signals",
        body: [
          "Splitting tasks across two cores solves network blocking, yet introduces concurrency hazards if tasks read or mutate globals directly. We replaced raw shared variables with explicit FreeRTOS primitives so data ownership stays unambiguous.",
          "Both the INA219 power sensors and the 16x2 character LCD share a single hardware I2C bus. Every transaction acquires g_mtxI2C before touching the wire and releases it immediately after, eliminating bus corruption without spending extra GPIO pins on a secondary software I2C interface. Multi-field state snapshots pass through g_mtxState, while telemetry, commands, and alert messages cross cores through bounded queues (g_qTelemetry, g_qCommand, g_qAlert).",
          "Urgent battery or safety conditions cannot wait behind queued telemetry frames. Raising g_semEmergency wakes the emergency path directly so protection logic fires before Core 0 finishes retrying a stalled webhook.",
        ],
      },
      {
        heading: "Design trade-offs to plan for up front",
        body: [
          "Bounded queues require selecting fixed depths at compile time. When Wi-Fi drops for an extended window, Core 0 stops draining g_qTelemetry, so Core 1 must use non-blocking sends or overwrite policies rather than waiting indefinitely for space in a full queue.",
          "Pinning tasks across cores also raises upfront engineering work: each FreeRTOS task requires its own stack budget, priority order, and careful lock ordering around g_mtxI2C and g_mtxState to avoid deadlocks. For hardware that mixes battery safety with cloud alerting, that discipline keeps local control deterministic even when the network disappears.",
        ],
      },
    ],
  },
];
