import { ThemeToggle } from "@/components/ThemeToggle";

const navItems = [
    { href: "#stacks", label: "Stacks" },
    { href: "#projects", label: "Projects" },
    { href: "#education", label: "Education" },
    { href: "#certificates", label: "Certificates" },
    { href: "#connect", label: "Connect" },
];

export function Navbar() {
    return (
        <header className="site-header">
            <a className="brand-mark" href="#top" aria-label="Go to top">
                ZK
            </a>
            <nav className="site-nav" aria-label="Primary navigation">
                {navItems.map((item) => (
                    <a key={item.href} href={item.href}>
                        {item.label}
                    </a>
                ))}
                <ThemeToggle />
            </nav>
        </header>
    );
}
