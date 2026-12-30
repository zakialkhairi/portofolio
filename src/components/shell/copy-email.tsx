"use client";

import { Check, Copy } from "lucide-react";
import { useEffect, useState } from "react";

type Status = "idle" | "copied" | "failed";

export function CopyEmail({ email }: { email: string }) {
  const [status, setStatus] = useState<Status>("idle");

  useEffect(() => {
    if (status === "idle") return;
    const id = setTimeout(() => setStatus("idle"), 2500);
    return () => clearTimeout(id);
  }, [status]);

  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setStatus("copied");
    } catch {
      setStatus("failed");
    }
  }

  const Icon = status === "copied" ? Check : Copy;

  return (
    <span className="flex flex-wrap items-center gap-x-1.5">
      <a
        href={`mailto:${email}`}
        className="inline-block break-all transition-colors duration-150 hover:text-fg pointer-coarse:-my-3 pointer-coarse:py-3"
      >
        {email}
      </a>
      <button type="button" onClick={copy} aria-label="Copy email" className="icon-btn -my-1 size-7">
        <Icon aria-hidden="true" className="size-3.5" strokeWidth={1.75} />
      </button>
      <span aria-live="polite" className="text-xs text-fg-subtle">
        {status === "copied" && "Copied"}
        {status === "failed" && "Copy failed. Select the address instead."}
      </span>
    </span>
  );
}
