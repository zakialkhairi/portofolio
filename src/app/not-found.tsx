import type { Metadata } from "next";
import Link from "next/link";
import { HatchDivider } from "@/components/shell/hatch-divider";

export const metadata: Metadata = { title: "Sheet not found" };

export default function NotFound() {
  return (
    <main id="main-content" tabIndex={-1} className="-mt-px outline-none">
      <HatchDivider label="ERR_404 // SHEET_NOT_FOUND" />
      <div className="gutter mx-auto max-w-3xl py-20 md:py-32">
        <h1 className="display-1">This sheet is not in the drawing set</h1>
        <p className="prose-body mt-4">
          The address may be mistyped, or the page may have moved. The project index lists every
          sheet that exists.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link href="/projects" className="btn btn-primary">
            Open project index
          </Link>
          <Link href="/" className="btn">
            Go to home
          </Link>
        </div>
      </div>
      <HatchDivider />
    </main>
  );
}
