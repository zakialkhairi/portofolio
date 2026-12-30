export const siteConfig = {
  name: "Muhammad Zaki Al Khairi",
  shortName: "Zaki",
  monogram: "ZK",
  role: "Computer Engineering Student · Systems, Networking & Web",
  studies: "Computer Engineering, Universitas Indonesia",
  url: "https://zakialkhairi.vercel.app",
  description:
    "Computer Engineering student building networked systems, embedded firmware, and web tools.",
  availability: "Open for Internships, Freelance & Full-Time Work",
  availabilityNote: "Available starting July 2027 · Remote or Jakarta",
  graduation: "August 2027 (target)",
  /** Set to a file in public/, such as "/images/avatar-mono.webp", to replace the placeholder. */
  avatar: null as string | null,
  cv: "/Muhammad_Zaki_Al_Khairi_CV_EN.pdf",
  githubLogin: "zakialkhairi",
  location: "DKI Jakarta, Indonesia",
  email: "zakialkhairi16@gmail.com",
  social: {
    github: "https://github.com/zakialkhairi",
    linkedin: "https://www.linkedin.com/in/zakialkhairi/",
  },
};

/** paragraphs: the About section and /index.md. highlights: /index.md only. */
export const about = {
  paragraphs: [
    "I'm Zaki, a Computer Engineering undergraduate at Universitas Indonesia working across Linux systems, computer networks, cybersecurity, embedded hardware, and full-stack web development.",
    "Most of my projects start from a practical constraint: serving Greater Jakarta transit data without heavy tile infrastructure, isolating SQL injection and IDOR flaws inside a controlled academic portal, or pinning real-time sensor and network tasks onto separate ESP32 cores. I rely on public transit daily and care about software that stays fast, legible, and straightforward to debug.",
    "Currently looking for a Kerja Praktik (engineering internship) in networking, Linux infrastructure, security, or full-stack engineering starting July 2027.",
  ],
  highlights: [
    {
      term: "Credential",
      detail:
        "CCNA: Switching, Routing, and Wireless Essentials, Cisco Networking Academy (May 2026).",
    },
    {
      term: "Teaching",
      detail:
        "Teaching Assistant for Advanced Mathematics (Matematika Lanjut), Universitas Indonesia.",
    },
  ],
};

/** Closing section, also at the end of /index.md. */
export const contact = {
  headline: "Open to internships, freelance, and full-time roles.",
  detail: "From July 2027, remote or in Jakarta. Email is the best way to reach me.",
};

/** The sections of the home page are in the command palette instead. */
export const navItems = [
  { label: "Home", href: "/" },
  { label: "Projects", href: "/projects" },
];
