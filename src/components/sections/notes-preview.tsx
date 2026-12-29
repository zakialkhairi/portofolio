// Titles only. Phase 5 adds the articles, and each row becomes a link then.
const plannedNotes = [
  {
    title: "Serving the Lintara basemap from one PMTiles file",
    topic: "Maps, static hosting",
  },
  {
    title: "Finding and fixing SQL injection and IDOR in Finpro Kemjar",
    topic: "Web security",
  },
];

export function NotesPreview() {
  return (
    <ul className="divide-y divide-edge border-t border-edge">
      {plannedNotes.map(({ title, topic }) => (
        <li key={title} className="gutter flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 py-5">
          <div>
            <h3 className="title-3">{title}</h3>
            <p className="prose-muted mt-1">{topic}</p>
          </div>
          <span className="cad-label">Not written yet</span>
        </li>
      ))}
    </ul>
  );
}
