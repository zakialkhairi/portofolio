const commit = process.env.VERCEL_GIT_COMMIT_SHA?.slice(0, 7) ?? "local";
const buildDate = new Date().toISOString().slice(0, 10);

const cells = [
  { term: "PROJECT", value: "PORTFOLIO ARCH", span: "col-span-2 md:col-span-3" },
  { term: "DRAWN BY", value: "M. ZAKI AL KHAIRI", span: "col-span-2 md:col-span-3" },
  { term: "REV", value: "01", span: "" },
  { term: "STATUS", value: "DEV", span: "" },
  { term: "SHEET", value: "1 OF 1", span: "md:col-span-2" },
  { term: "BUILD", value: `${commit} / ${buildDate}`, span: "md:col-span-2" },
];

export function BlueprintFooter() {
  return (
    <footer className="border-b border-edge">
      <div className="mx-auto max-w-3xl">
        <dl className="grid grid-cols-2 gap-px border-b border-edge bg-edge md:grid-cols-6">
          {cells.map(({ term, value, span }) => (
            <div key={term} className={`bg-bg px-4 py-3 md:px-6 xl:px-8 ${span}`}>
              <dt className="cad-label">{term}</dt>
              <dd className="mt-1 font-mono text-[0.8125rem] text-fg-secondary">{value}</dd>
            </div>
          ))}
        </dl>
        <a
          href="/llms.txt"
          className="inline-flex min-h-11 items-center px-4 font-mono text-[0.8125rem] text-fg-muted underline decoration-edge-interactive underline-offset-4 transition-colors duration-150 hover:text-fg hover:decoration-current active:text-fg-subtle md:px-6 xl:px-8"
        >
          llms.txt
        </a>
      </div>
    </footer>
  );
}
