const highlights = [
  {
    term: "Core builds",
    detail:
      "Five flagship projects: Jabodetabek transit data, a network security lab, ESP32 FreeRTOS telemetry, AI route agents, and VPS-deployed web software.",
  },
  {
    term: "Systems foundation",
    detail: "Bare-metal AVR Assembly, VHDL sorting on FPGA, and POSIX C systems programming.",
  },
  {
    term: "Credentials",
    detail:
      "Two Cisco CCNA courses and Red Hat Linux Fundamentals (RH104), all completed in 2026.",
  },
  {
    term: "Looking for",
    detail:
      "A Kerja Praktik (internship) from July 2027 in networking, Linux and cloud infrastructure, IoT, security, or full-stack development.",
  },
];

export function AboutProfile() {
  return (
    <>
      <div className="gutter space-y-4 pb-10">
        <p className="prose-body">
          I am a sixth-semester Computer Engineering student at the Department of Electrical
          Engineering, Faculty of Engineering, Universitas Indonesia (FTUI). My work spans
          full-stack web applications, Linux server administration, computer networking, embedded
          C++ and AVR firmware, and practical network security labs.
        </p>
        <p className="prose-body">
          Outside classes, I am a teaching assistant (Asisten Dosen) for Advanced Mathematics
          (Matematika Lanjut) at UI. Before that I ran policy research and discussion forums at IME
          FTUI.
        </p>
      </div>
      <dl className="grid gap-px border-t border-edge bg-edge md:grid-cols-2">
        {highlights.map(({ term, detail }) => (
          <div key={term} className="gutter bg-bg py-5">
            <dt className="text-sm font-medium text-fg">{term}</dt>
            <dd className="prose-muted mt-1.5">{detail}</dd>
          </div>
        ))}
      </dl>
    </>
  );
}
