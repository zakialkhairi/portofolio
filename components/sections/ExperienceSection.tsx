const experiences = [
  {
    role: "Staff of Strategy Research and Action",
    organization: "Ikatan Mahasiswa Elektro FTUI (IME FTUI)",
    period: "Feb 2025 - Dec 2025",
    points: [
      "Conducted policy research and synthesized socio-political issues into discussion materials for engineering students.",
      "Served as Event Lead for Diskusi Elektro, a recurring 50+ participant discussion forum.",
      "Designed campaign and event publication materials including posters and infographics using Figma.",
    ],
  },
];

export function ExperienceSection() {
  return (
    <section id="experience" className="portfolio-section" aria-labelledby="experience-title">
      <div className="section-title-row">
        <h2 id="experience-title">Experience</h2>
        <span aria-hidden="true" />
      </div>
      <div className="timeline">
        {experiences.map((experience) => (
          <article className="timeline-item" key={experience.role}>
            <div className="timeline-node" aria-hidden="true"><span /></div>
            <div className="timeline-heading">
              <div>
                <h3>{experience.role}</h3>
                <p>{experience.organization}</p>
              </div>
              <time>{experience.period}</time>
            </div>
            <ul>
              {experience.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}
