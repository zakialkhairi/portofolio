export type NavItem = {
  label: string;
  /** null: the section has no content yet, so the nav shows it as "soon" instead of a link. */
  href: `#${string}` | null;
};

export const siteConfig = {
  name: "Muhammad Zaki Al Khairi",
  shortName: "Zaki",
  monogram: "ZK",
  url: "https://zakialkhairi.vercel.app",
  description:
    "Computer Engineering student at Universitas Indonesia. I build network tooling, embedded firmware, Linux infrastructure, and full-stack web software.",
  location: "Jakarta Selatan / Depok, Indonesia",
  email: "zakialkhairi16@gmail.com",
  social: {
    github: "https://github.com/zakialkhairi",
    linkedin: "https://www.linkedin.com/in/zakialkhairi/",
  },
};

export const navItems: NavItem[] = [
  { label: "HOME", href: "#top" },
  { label: "PROJECTS", href: "#projects" },
  { label: "STACK", href: "#stack" },
  { label: "NOTES", href: null },
];
