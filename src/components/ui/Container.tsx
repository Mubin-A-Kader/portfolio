import type { ReactNode } from "react";

/** Single page container: every section, the navbar and the footer share these edges. */
export const containerClass = "mx-auto w-full max-w-[72rem] px-5 sm:px-8 lg:px-10";

export function Container({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return <div className={`${containerClass} ${className}`}>{children}</div>;
}
