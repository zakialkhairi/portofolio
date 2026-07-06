const links = [
  { label: "GitHub", href: "https://github.com/zakialkhairi" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/zakialkhairi/" },
  { label: "Instagram", href: "https://www.instagram.com/zakialkhairi" },
];

export function ConnectSection() {
  return (
    <section id="connect" className="portfolio-section connect-section" aria-labelledby="connect-title">
      <div className="section-title-row centered">
        <span aria-hidden="true" />
        <h2 id="connect-title">Let&apos;s build something useful</h2>
        <span aria-hidden="true" />
      </div>
      <p>
        Open to conversations around web applications, data-driven products, AI integration, networking, and embedded
        systems.
      </p>
      <div className="contact-panel">
        <a href="mailto:zakialkhairi16@gmail.com">zakialkhairi16@gmail.com</a>
        <span>+62-858-8733-3078</span>
      </div>
      <div className="social-grid">
        {links.map((link) => (
          <a className="glow-card" href={link.href} key={link.label} target="_blank" rel="noopener noreferrer">
            {link.label}
          </a>
        ))}
      </div>
    </section>
  );
}
