const projects = [
    {
        name: "Applytics",
        meta: "TypeScript · 2026",
        summary:
            "Full-featured job application tracker built with Next.js, Express.js, PostgreSQL, and Redis. Includes multi-stage tracking, status history, interview reminders, notes, analytics, JWT authentication, email verification, and VPS deployment with Nginx and Cloudflare Tunnel.",
    },
    {
        name: "Smart Door Lock with Multi-Mode Access",
        meta: "AVR Assembly · 2026",
        summary:
            "Arduino-based smart door lock with password access, serial status monitoring, hardware interrupts, timer-based lockout logic, and direct register manipulation.",
    },
    {
        name: "Is There Anyone?",
        meta: "Java · 2025",
        summary:
            "2D top-down horror escape game using object-oriented principles, class inheritance, encapsulation, mission progression, and multi-state win/lose game loops.",
    },
    {
        name: "16-Channel Parallel Sorting Network",
        meta: "VHDL · 2025",
        summary:
            "FPGA hardware sorter for 16 simultaneous integer inputs using a Bitonic Sort architecture with deterministic fixed-latency behavior.",
    },
    {
        name: "FAST",
        meta: "Flood Alert System · 2024",
        summary:
            "Hardware flood early warning system using an ultrasonic sensor, IC 555 timer, NOR gate latch, binary counter, and 7-segment display. Responsible for Proteus simulation and component integration testing.",
    },
];

export function ProjectsSection() {
    return (
        <section id="projects" className="section" aria-labelledby="projects-title">
            <div className="section-heading">
                <p className="eyebrow">Projects</p>
                <h2 id="projects-title">Selected work</h2>
            </div>
            <div className="project-list">
                {projects.map((project) => (
                    <article className="project-item" key={project.name}>
                        <p>{project.meta}</p>
                        <h3>{project.name}</h3>
                        <span>{project.summary}</span>
                    </article>
                ))}
            </div>
        </section>
    );
}
