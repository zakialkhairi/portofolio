const contactCards = [
  { label: "Email", value: "zakialkhairi16@gmail.com", href: "mailto:zakialkhairi16@gmail.com" },
  { label: "Location", value: "Jakarta Selatan, Indonesia" },
  { label: "Network", value: "GitHub / LinkedIn", href: "https://github.com/zakialkhairi" },
];

export function HeroSection() {
  return (
    <section id="top" className="hero-section" aria-labelledby="hero-title">
      <div className="hero-intro">
        <p className="eyebrow">Jakarta Selatan, Indonesia</p>
        <h1 id="hero-title">Muhammad Zaki Al Khairi</h1>
        <p className="role-line">Computer Engineering Student</p>
        <div className="availability-pill">
          <span aria-hidden="true" /> Open to web, data, AI, networking, and embedded systems
        </div>
      </div>

      <div className="contact-card-grid" aria-label="Contact details">
        {contactCards.map((card) => (
          <article className="info-card glow-card" key={card.label}>
            <span className="card-icon" aria-hidden="true">/</span>
            <p className="card-label">{card.label}</p>
            {card.href ? (
              <a href={card.href} target={card.href.startsWith("http") ? "_blank" : undefined} rel={card.href.startsWith("http") ? "noopener noreferrer" : undefined}>
                {card.value}
              </a>
            ) : (
              <span>{card.value}</span>
            )}
          </article>
        ))}
      </div>

      <div className="about-panel">
        <div className="section-title-row">
          <h2>About</h2>
          <span aria-hidden="true" />
        </div>
        <p>
          Computer Engineering student at Universitas Indonesia, focused on full-stack web development, data management,
          and AI integration. Builds with Next.js, TypeScript, PostgreSQL, and Redis, with a working knowledge of
          computer networking and network management. Interested in intelligent, data-driven applications that bridge
          software engineering and AI.
        </p>
        <p>
          Also leads event operations and policy research for IME FTUI, coordinating a 50+ person discussion forum
          end-to-end.
        </p>
        <div className="cta-row" aria-label="Primary links">
          <a className="button primary" href="/Muhammad_Zaki_Al_Khairi_CV_EN.pdf" download>
            Download CV
          </a>
          <a className="button secondary" href="https://github.com/zakialkhairi" target="_blank" rel="noopener noreferrer">
            View GitHub
          </a>
        </div>
      </div>
    </section>
  );
}
