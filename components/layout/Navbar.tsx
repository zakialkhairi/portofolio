const navItems = [
  { href: "#top", label: "Home" },
  { href: "#stacks", label: "Stack" },
  { href: "#experience", label: "Experience" },
  { href: "#projects", label: "Projects" },
  { href: "#connect", label: "Contact" },
];

export function Navbar() {
  return (
    <header className="site-header">
      <div className="site-header-inner">
        <a className="brand-wordmark" href="#top" aria-label="Go to top">
          ZK/CE
        </a>
        <nav className="site-nav" aria-label="Primary navigation">
          {navItems.map((item) => (
            <a key={item.href} href={item.href}>
              {item.label}
            </a>
          ))}
        </nav>
        <a className="resume-button" href="/Muhammad_Zaki_Al_Khairi_CV_EN.pdf" download>
          Resume
        </a>
      </div>
    </header>
  );
}
