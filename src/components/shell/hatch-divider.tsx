export function HatchDivider({ label }: { label?: string }) {
  return (
    <div aria-hidden="true" className="hatch-divider">
      <div className="relative mx-auto flex h-full max-w-3xl items-center px-2 md:px-4 xl:px-6">
        <span className="crosshair absolute -top-1 -left-[3px] z-(--z-ruler) max-md:hidden" />
        <span className="crosshair absolute -top-1 -right-[3px] z-(--z-ruler) max-md:hidden" />
        {label && <span className="cad-label bg-bg px-2">{label}</span>}
      </div>
    </div>
  );
}
