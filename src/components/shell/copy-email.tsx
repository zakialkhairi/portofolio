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
    <span className="flex flex-wrap items-center gap-x-4">
      <span className="min-w-0 text-sm break-all text-fg-secondary">{email}</span>
      <button type="button" onClick={copy} className="text-link">
        <Icon aria-hidden="true" size={15} strokeWidth={1.65} />
        Copy<span className="sr-only"> email</span>
      </button>
      <span aria-live="polite" className="text-sm text-fg-muted">
        {status === "copied" && "Copied"}
        {status === "failed" && "Copy failed. Select the address instead."}
      </span>
    </span>
  );
}
