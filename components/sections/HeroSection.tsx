import Image from "next/image";

export function HeroSection() {
    return (
        <section id="top" className="hero-section" aria-labelledby="hero-title">
            <div className="hero-copy">
                <p className="eyebrow">Jakarta Selatan, Indonesia</p>
                <h1 id="hero-title">Muhammad Zaki Al Khairi</h1>
                <p className="role-line">Computer Engineering Student</p>
                <div className="cta-row" aria-label="Primary links">
                    <a className="button primary" href="/Muhammad_Zaki_Al_Khairi_CV_EN.pdf" download>
                        Download CV
                    </a>
                    <a className="button" href="https://github.com/zakialkhairi">
                        View GitHub
                    </a>
                </div>
                <div className="about-rule" />
                <p className="about-text">
                    Computer Engineering student at Universitas Indonesia, focused on
                    full-stack web development, data management, and AI integration.
                    Builds with Next.js, TypeScript, PostgreSQL, and Redis, with a working
                    knowledge of computer networking and network management. Interested in
                    intelligent, data-driven applications that bridge software engineering
                    and AI.
                </p>
                <p className="about-note">
                    Also leads event operations and policy research for IME FTUI,
                    coordinating a 50+ person discussion forum end-to-end.
                </p>
            </div>
            <div className="profile-frame" aria-label="Profile portrait">
                <Image
                    src="/images/profile/profile.jpeg"
                    alt="Muhammad Zaki Al Khairi"
                    width={420}
                    height={520}
                    priority
                />
            </div>
        </section>
    );
}
