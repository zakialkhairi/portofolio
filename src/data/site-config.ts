export const siteConfig = {
  name: "Muhammad Zaki Al Khairi",
  shortName: "Zaki",
  monogram: "ZK",
  role: "Computer Engineering Student · Systems, Networking & Web",
  microLabel: "Teknik Komputer · Universitas Indonesia · Available July 2027",
  url: "https://zakialkhairi.vercel.app",
  description:
    "Computer Engineering student building networked systems, embedded firmware, and web tools.",
  availability: "Open for KP / Internship · July 2027",
  graduation: "August 2027 (target)",
  /** Set to a file in public/, such as "/images/avatar-mono.webp", to replace the placeholder. */
  avatar: null as string | null,
  cv: "/Muhammad_Zaki_Al_Khairi_CV_EN.pdf",
  githubLogin: "zakialkhairi",
  location: "Jakarta Selatan / Depok, Indonesia",
  email: "zakialkhairi16@gmail.com",
  social: {
    github: "https://github.com/zakialkhairi",
    linkedin: "https://www.linkedin.com/in/zakialkhairi/",
  },
};

/** Shared by the About section and /index.md, so both always say the same thing. */
export const about = {
  paragraphs: [
    "I'm Zaki, a Computer Engineering undergraduate at Universitas Indonesia working across Linux systems, computer networks, cybersecurity, embedded hardware, and full-stack web development.",
    "Most of my projects start from a practical constraint: serving Greater Jakarta transit data without heavy tile infrastructure, isolating SQL injection and IDOR flaws inside a controlled academic portal, or pinning real-time sensor and network tasks onto separate ESP32 cores. I rely on public transit daily and care about software that stays fast, legible, and straightforward to debug.",
    "Currently looking for a Kerja Praktik (engineering internship) in networking, Linux infrastructure, security, or full-stack engineering starting July 2027.",
  ],
  highlights: [
    {
      term: "Coursework focus",
      detail:
        "Operating Systems, Computer Networks, Network Security, Real-Time Systems & IoT, Embedded Systems, Database Systems, and Modern Computer Architecture.",
    },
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

/** section is the id each link stands for, used by the header as data-section-link. */
export const navItems = [
  { label: "Home", href: "/", section: "hero" },
  { label: "Projects", href: "/projects", section: "projects" },
  { label: "Stack", href: "/#stack", section: "stack" },
  { label: "Experience", href: "/#experience", section: "experience" },
  { label: "Notes", href: "/#notes", section: "notes" },
];
