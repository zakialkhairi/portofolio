import Image from "next/image";

const stackGroups = [
    {
        title: "Languages",
        items: [
            ["Python", "/images/stacks/python.webp"],
            ["C", "/images/stacks/c.webp"],
            ["C++", "/images/stacks/cpp.webp"],
            ["Java", "/images/stacks/java.webp"],
            ["TypeScript", "/images/stacks/typescript.webp"],
            ["JavaScript", "/images/stacks/javascript.jpg"],
            ["SQL", "/images/stacks/Sql_data_base_with_logo.png"],
            ["VHDL", "/images/stacks/vhdl.png"],
        ],
    },
    {
        title: "Web & Data",
        items: [
            ["Next.js", "/images/stacks/next-js.png"],
            ["React", "/images/stacks/react.webp"],
            ["PostgreSQL", "/images/stacks/postgresql.webp"],
            ["Redis", "/images/stacks/redis-color.png"],
            ["Supabase", "/images/stacks/supabase.png"],
            ["Neon", "/images/stacks/neon.png"],
            ["Cloudflare", "/images/stacks/cloudflare.png"],
            ["Nginx", "/images/stacks/nginx.png"],
        ],
    },
    {
        title: "Tools",
        items: [
            ["Git", "/images/stacks/git.png"],
            ["GitHub", "/images/stacks/github.svg"],
            ["Postman", "/images/stacks/postman.png"],
            ["VS Code", "/images/stacks/vscode.png"],
            ["IntelliJ IDEA", "/images/stacks/intellij-idea.webp"],
            ["Cisco Packet Tracer", "/images/stacks/cisco-packet-tracer.png"],
            ["Proteus", "/images/stacks/proteus.png"],
            ["Arduino IDE", "/images/stacks/arduino-ide.png"],
            ["Ubuntu", "/images/stacks/ubuntu.svg"],
        ],
    },
];

export function StacksSection() {
    return (
        <section id="stacks" className="section stacks-section" aria-labelledby="stacks-title">
            <div className="section-heading centered">
                <p className="eyebrow">Stacks</p>
                <h2 id="stacks-title">Tools I build with</h2>
                <p>
                    A centered map of the languages, web tooling, data platforms, and
                    engineering tools from the CV.
                </p>
            </div>
            <div className="stack-groups">
                {stackGroups.map((group) => (
                    <article className="stack-group" key={group.title}>
                        <h3>{group.title}</h3>
                        <div className="stack-grid">
                            {group.items.map(([name, src]) => (
                                <div className="stack-item" key={name}>
                                    <Image src={src} alt="" width={48} height={48} />
                                    <span>{name}</span>
                                </div>
                            ))}
                        </div>
                    </article>
                ))}
            </div>
        </section>
    );
}
