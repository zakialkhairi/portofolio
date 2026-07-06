const projects = [
  {
    name: "Applytics",
    meta: "TypeScript - 2026",
    tags: ["Next.js", "Express.js", "PostgreSQL", "Redis", "JWT"],
    summary:
      "Full-featured job application tracker with multi-stage status tracking, status history, interview reminders, notes, analytics, email verification, and VPS deployment through Nginx and Cloudflare Tunnel.",
  },
  {
    name: "Smart Door Lock with Multi-Mode Access",
    meta: "AVR Assembly - 2026",
    tags: ["AVR", "Interrupts", "Timers", "Serial Output"],
    summary:
      "Arduino-based smart lock with password access, serial status monitoring, responsive interrupt handling, timer-based lockout logic, and direct register manipulation.",
  },
  {
    name: "Is There Anyone?",
    meta: "Java - 2025",
    tags: ["Java", "OOP", "Game Loop"],
    summary:
      "2D top-down horror escape game using inheritance, encapsulation, mission progression, map navigation, and multi-state win/lose game loop management.",
  },
  {
    name: "16-Channel Parallel Sorting Network",
    meta: "VHDL - 2025",
    tags: ["VHDL", "FPGA", "Bitonic Sort"],
    summary:
      "FPGA hardware sorter for 16 simultaneous integer inputs using a Bitonic Sort architecture with deterministic fixed latency regardless of input pattern.",
  },
  {
    name: "FAST (Flood Alert System)",
    meta: "Hardware - 2024",
    tags: ["Proteus", "HC-SR04", "IC 555", "7-Segment"],
    summary:
      "Flood early warning system using ultrasonic sensing, IC 555 timing, NOR gate latch logic, binary counting, LED indicators, buzzer alarm, and Proteus validation.",
  },
];

export function ProjectsSection() {
  return (
    <section id="projects" className="portfolio-section" aria-labelledby="projects-title">
      <div className="section-title-row spacious">
        <h2 id="projects-title">Selected Works</h2>
        <span aria-hidden="true" />
      </div>
      <div className="project-grid">
        {projects.map((project, index) => (
          <article className="project-card glow-card" key={project.name}>
            <div className="project-visual" aria-hidden="true">
              <span>{String(index + 1).padStart(2, "0")}</span>
            </div>
            <div className="project-content">
              <p className="project-meta">{project.meta}</p>
              <h3>{project.name}</h3>
              <p>{project.summary}</p>
              <div className="chip-list compact">
                {project.tags.map((tag) => (
                  <span className="tech-chip" key={tag}>{tag}</span>
                ))}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
