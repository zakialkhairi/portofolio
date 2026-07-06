const stackGroups = [
  {
    title: "Programming Languages",
    items: ["Python", "C", "C++", "Java", "TypeScript", "JavaScript", "SQL", "AVR Assembly", "VHDL"],
  },
  {
    title: "Frameworks and Libraries",
    items: ["Next.js", "React", "Express.js"],
  },
  {
    title: "Databases and Infrastructure",
    items: ["PostgreSQL", "Redis", "Supabase", "Neon", "Nginx", "Cloudflare"],
  },
  {
    title: "Tools and Platforms",
    items: ["Git", "GitHub", "Postman", "Proteus", "Arduino IDE", "VS Code", "IntelliJ IDEA", "Cisco Packet Tracer", "Ubuntu"],
  },
];

export function StacksSection() {
  return (
    <section id="stacks" className="portfolio-section" aria-labelledby="stacks-title">
      <div className="section-title-row">
        <h2 id="stacks-title">Tech Stack</h2>
        <span aria-hidden="true" />
      </div>
      <div className="stack-groups">
        {stackGroups.map((group) => (
          <article className="stack-group" key={group.title}>
            <h3>{group.title}</h3>
            <div className="chip-list">
              {group.items.map((item) => (
                <span className="tech-chip" key={item}>{item}</span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
