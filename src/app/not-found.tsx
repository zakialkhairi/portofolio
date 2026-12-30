import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <main id="main-content" tabIndex={-1} className="flex-1 bg-bg px-4 py-20 outline-none sm:py-28">
      <h1 className="title-page">This page does not exist</h1>
      <p className="body mt-3">
        The address may be mistyped, or the page may have moved. The projects page lists everything
        that is published.
      </p>
      <div className="mt-6 flex flex-wrap gap-2">
        <Link href="/projects" className="btn btn-primary">
          Open projects
        </Link>
        <Link href="/" className="btn">
          Go to home
        </Link>
      </div>
    </main>
  );
}
