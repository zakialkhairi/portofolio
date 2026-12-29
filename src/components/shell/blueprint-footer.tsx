const commit = process.env.VERCEL_GIT_COMMIT_SHA?.slice(0, 7) ?? "local";
const buildDate = new Date().toISOString().slice(0, 10);

const cells = [
  { term: "PROJECT", value: "PORTFOLIO ARCHITECTURE", span: "col-span-2 md:col-span-3" },
  { term: "DRAWN BY", value: "M. ZAKI AL KHAIRI", span: "col-span-2 md:col-span-3" },
  { term: "LOC", value: "JAKARTA, ID // UTC+7", span: "col-span-2" },
  { term: "REV", value: "01", span: "" },
  { term: "SHEET", value: "1 OF 1", span: "" },
  { term: "STATUS", value: "PRODUCTION", span: "md:col-span-2" },
  { term: "BUILD", value: `${commit} / ${buildDate}`, span: "md:col-span-2" },
  {
    term: "CREDITS",
    value:
      "Layout rhythm inspired by chanhdai.com and CAD motion language inspired by parminder.pro.",
    span: "col-span-2 md:col-span-4",
  },
];

export function BlueprintFooter() {
  return (
    <footer className="border-b border-edge max-lg:pb-16">
      <div className="mx-auto max-w-3xl">
        <dl className="grid grid-cols-2 gap-px border-b border-edge bg-edge md:grid-cols-6">
          {cells.map(({ term, value, span }) => (
            <div key={term} className={`bg-bg gutter py-3 ${span}`}>
              <dt className="cad-label">{term}</dt>
              <dd className="mt-1 font-mono text-[0.8125rem] text-fg-secondary">{value}</dd>
            </div>
          ))}
        </dl>
        <div className="gutter flex flex-wrap gap-x-6">
          <a href="/llms.txt" className="text-link font-mono">
            llms.txt
          </a>
          <a href="/index.md" className="text-link font-mono">
            index.md
          </a>
        </div>
      </div>
    </footer>
  );
}
