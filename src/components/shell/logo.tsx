import type { SVGProps } from "react";

/** The ZK mark, on a grid of 8 by 6 squares. The header and the social preview image both draw it. */
export function Logo(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 8 6"
      fill="currentColor"
      shapeRendering="crispEdges" // Or Firefox blurs the squares at 125%.
      aria-hidden="true"
      {...props}
    >
      <path d="M0 0H5V2H6V1H7V5H6V4H5V6H0V4H1V3H2V1H0ZM3 2V3H2V5H4V2ZM7 0H8V1H7ZM7 5H8V6H7Z" />
    </svg>
  );
}
