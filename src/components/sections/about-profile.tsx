import { about } from "@/data/site-config";

export function AboutProfile() {
  return (
    <>
      <div className="gutter space-y-4 pb-10">
        {about.paragraphs.map((paragraph) => (
          <p key={paragraph} className="prose-body">
            {paragraph}
          </p>
        ))}
      </div>
      <dl className="grid gap-px border-t border-edge bg-edge md:grid-cols-2">
        {about.highlights.map(({ term, detail }) => (
          <div key={term} className="gutter bg-bg py-5 md:first:col-span-2">
            <dt className="text-sm font-medium text-fg">{term}</dt>
            <dd className="prose-muted mt-1.5">{detail}</dd>
          </div>
        ))}
      </dl>
    </>
  );
}
