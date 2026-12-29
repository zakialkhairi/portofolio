import Link from "next/link";
import { notes } from "@/data/notes";
import { pad } from "@/lib/pad";

export function NotesPreview() {
  return (
    <ul className="divide-y divide-edge border-t border-edge">
      {notes.map((note, index) => (
        <li key={note.slug} data-reveal={index}>
          <Link
            href={`/notes/${note.slug}`}
            className="gutter grid gap-x-6 gap-y-2 py-5 -outline-offset-2 transition-colors duration-150 hover:bg-surface-hover active:bg-surface-elevated md:grid-cols-[4.5rem_1fr_auto]"
          >
            <span className="cad-label leading-6">NOTE-{pad(index + 1)}</span>
            <div>
              <h3 className="title-3 underline decoration-edge-interactive underline-offset-4">
                {note.title}
              </h3>
              <p className="prose-muted mt-1.5">{note.summary}</p>
            </div>
            <span className="cad-label leading-6 md:text-right">{note.topic}</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
