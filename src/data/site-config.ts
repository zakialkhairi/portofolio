export const siteConfig = {
  name: "Muhammad Zaki Al Khairi",
  shortName: "Zaki",
  monogram: "ZK",
  role: "Computer Engineering Student · Systems, Networking & Web",
  studies: "Computer Engineering, Universitas Indonesia",
  url: "https://zakialkhairi.vercel.app",
  description:
    "Computer Engineering student building networked systems, embedded firmware, and web tools.",
  availability: "Open for Teamwork and Opportunity",
  /** Take turns with the line above. Exactly three: .phrase in globals.css is timed for four lines. */
  availabilityVariants: [
    "Ready to Collaborate and Contribute",
    "Available for New Teams and Roles",
    "Looking for Teams and New Challenges",
  ],
  graduation: "August 2028 (target)",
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

/** One bullet each, in the About section and /index.md. About the person, not the projects. */
export const about = [
  "I'm Zaki, a Computer Engineering undergraduate at Universitas Indonesia, based in Jakarta.",
  "I work across Linux systems, computer networks, cybersecurity, embedded hardware, and full-stack web development.",
  "I care about software that stays fast, legible, and straightforward to debug.",
  "I have been a teaching assistant for Advanced Mathematics (Matematika Lanjut) and led Diskusi Elektro, a student discussion forum with 50+ participants per session.",
  "I rely on public transit every day.",
];

/** The sections of the home page are in the command palette instead. */
export const navItems = [
  { label: "Home", href: "/" },
  { label: "Projects", href: "/projects" },
];
