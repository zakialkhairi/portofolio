import type { ReactNode } from "react";

/** Draws the two rails over the whole page height, so they run unbroken through every module. */
export function SiteFrame({ children }: { children: ReactNode }) {
  return (
    <div className="relative z-(--z-content) min-h-dvh overflow-x-clip">
      {/* Before the children, so divider crosshairs on the same layer paint over the rails. */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-(--z-ruler)">
        <div className="relative mx-auto h-full max-w-3xl border-x border-edge">
          {/* Reserved lane for the phase 3 micro-ruler. */}
          <div
            data-slot="micro-ruler"
            className="absolute inset-y-0 right-full w-10 border-l border-edge max-xl:hidden"
          />
        </div>
      </div>

      {children}
    </div>
  );
}
