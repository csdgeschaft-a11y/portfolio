/*
 * From Uiverse.io by Li-Deheng - https://uiverse.io/Li-Deheng/shy-moth-10
 * MIT License, Copyright (c) Li-Deheng (李德恒)
 * Adds the flowing arrow and hover animations to a link. Keeps the look of the
 * classes passed in. Animation styles: app/globals.css (.arrow-flow).
 */
import Link from "next/link";
import type { ReactNode } from "react";

export function ArrowFlowLink({
  href,
  className,
  children,
}: {
  href: string;
  className: string;
  children: ReactNode;
}): ReactNode {
  return (
    <Link href={href} className={`${className} arrow-flow`}>
      <span>{children}</span>
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 66 43" aria-hidden="true">
        <polygon points="39.58,4.46 44.11,0 66,21.5 44.11,43 39.58,38.54 56.94,21.5" />
        <polygon points="19.79,4.46 24.32,0 46.21,21.5 24.32,43 19.79,38.54 37.15,21.5" />
        <polygon points="0,4.46 4.53,0 26.42,21.5 4.53,43 0,38.54 17.36,21.5" />
      </svg>
    </Link>
  );
}