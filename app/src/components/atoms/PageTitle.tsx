import type { ReactNode } from "react";
import { twMerge } from "tailwind-merge";

type HeadingProps = {
  children: ReactNode;
  className?: string;
};

/** Main page title – one per page. Spacing is set by the page via className. */
export function PageTitle({ children, className }: HeadingProps) {
  return (
    <h1 lang="de" className={twMerge("text-2xl font-extrabold text-emerald-900 md:text-3xl break-words hyphens-auto", className)}>
      {children}
    </h1>
  );
}

/** Section heading inside a page or card. */
export function SectionTitle({ children, className }: HeadingProps) {
  return (
    <h2 lang="de" className={twMerge("text-2xl md:text-3xl font-semibold text-emerald-800 break-words hyphens-auto", className)}>
      {children}
    </h2>
  );
}