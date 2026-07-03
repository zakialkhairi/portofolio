import Image from "next/image";

const education = [
    {
        school: "Universitas Indonesia",
        detail: "Computer Engineering · Current GPA 3.22",
        period: "2024 - Present",
        place: "Depok, Jawa Barat",
        logo: "/images/education/makara-ui.webp",
    },
    {
        school: "SMA Negeri 8 Jakarta",
        detail: "GPA 86.21",
        period: "2021 - 2024",
        place: "Jakarta Selatan, DKI Jakarta",
        logo: "/images/education/logo-smandel.jpg",
    },
];

export function EducationSection() {
    return (
        <section id="education" className="section" aria-labelledby="education-title">
            <div className="section-heading">
                <p className="eyebrow">Education</p>
                <h2 id="education-title">Academic path</h2>
            </div>
            <div className="education-grid">
                {education.map((item) => (
                    <article className="education-card" key={item.school}>
                        <Image src={item.logo} alt="" width={72} height={72} />
                        <div>
                            <p>{item.period}</p>
                            <h3>{item.school}</h3>
                            <span>{item.detail}</span>
                            <small>{item.place}</small>
                        </div>
                    </article>
                ))}
            </div>
        </section>
    );
}
