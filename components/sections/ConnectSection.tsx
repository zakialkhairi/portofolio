import Image from "next/image";

const links = [
    {
        label: "GitHub",
        href: "https://github.com/zakialkhairi",
        icon: "/images/connect/github.svg",
    },
    {
        label: "LinkedIn",
        href: "https://www.linkedin.com/in/zakialkhairi/",
        icon: "/images/connect/linkedin.webp",
    },
    {
        label: "Instagram",
        href: "https://www.instagram.com/zakialkhairi",
        icon: "/images/connect/instagram.svg",
    },
];

export function ConnectSection() {
    return (
        <section id="connect" className="section connect-section" aria-labelledby="connect-title">
            <div className="section-heading centered">
                <p className="eyebrow">Connect</p>
                <h2 id="connect-title">Let&apos;s build something useful</h2>
                <p>
                    Open to conversations around web applications, data-driven products,
                    AI integration, networking, and embedded systems.
                </p>
            </div>
            <div className="contact-panel">
                <a href="mailto:zakialkhairi16@gmail.com">zakialkhairi16@gmail.com</a>
                <span>+62-858-8733-3078</span>
            </div>
            <div className="social-grid">
                {links.map((link) => (
                    <a href={link.href} key={link.label} aria-label={link.label}>
                        <Image src={link.icon} alt="" width={34} height={34} />
                        <span>{link.label}</span>
                    </a>
                ))}
            </div>
        </section>
    );
}
