import Image from "next/image";

const certificates = [
    {
        name: "CCNA - Introduction to Networks",
        issuer: "Cisco · 2026",
        image: "/images/certificate/introduction-to-network-cisco.png",
    },
    {
        name: "CCNA - Switching, Routing, and Wireless Essentials",
        issuer: "Cisco · 2026",
        image: "/images/certificate/switching-routing-&-wireless-essential-cisco.png",
    },
    {
        name: "Red Hat - Getting Started with Linux Fundamentals",
        issuer: "RH104 - RHA, Ver. 9.1 · 2026",
        image: "/images/certificate/linux-fundamentals-redhat.png",
    },
];

export function CertificateSection() {
    return (
        <section id="certificates" className="section" aria-labelledby="certificates-title">
            <div className="section-heading">
                <p className="eyebrow">Certificates</p>
                <h2 id="certificates-title">Networking and Linux credentials</h2>
            </div>
            <div className="certificate-grid">
                {certificates.map((certificate) => (
                    <article className="certificate-card" key={certificate.name}>
                        <Image
                            src={certificate.image}
                            alt=""
                            width={640}
                            height={420}
                            sizes="(max-width: 760px) 100vw, 33vw"
                        />
                        <div>
                            <p>{certificate.issuer}</p>
                            <h3>{certificate.name}</h3>
                        </div>
                    </article>
                ))}
            </div>
        </section>
    );
}
