import type { ReactNode } from "react";

type PagePlaceholderProps = {
  title: string;
  /** What this page is for, taken from section 4 of docs/PLAN.md. */
  purpose: string;
  /** The "Must include" list for this page from docs/PLAN.md. */
  mustInclude: readonly string[];
  children?: ReactNode;
};

/**
 * Temporary page body used during Phase 0. Replace it page by page in Phase 2;
 * the launch checklist requires that no placeholder text ships.
 */
export function PagePlaceholder({
  title,
  purpose,
  mustInclude,
  children,
}: PagePlaceholderProps) {
  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-20">
      <p className="rise text-sm text-muted-foreground">Placeholder page</p>
      <h1 className="text-magic mt-2 w-fit text-4xl font-semibold sm:text-5xl lg:text-6xl">
        {title}
      </h1>
      <p className="rise mt-4 max-w-2xl text-lg text-muted-foreground">
        {purpose}
      </p>
      <div className="glass reveal mt-10 max-w-2xl rounded-2xl p-6">
      <h2 className="text-sm font-medium">Will include</h2>
      <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-muted-foreground">
        {mustInclude.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
      </div>
      {children}
    </div>
  );
}
