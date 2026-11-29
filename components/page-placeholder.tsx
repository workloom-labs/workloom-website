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
    <div className="mx-auto w-full max-w-5xl px-4 py-16">
      <p className="text-sm text-muted-foreground">Placeholder page</p>
      <h1 className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">
        {title}
      </h1>
      <p className="mt-4 max-w-2xl text-muted-foreground">{purpose}</p>
      <h2 className="mt-8 text-sm font-medium">Will include</h2>
      <ul className="mt-2 list-disc pl-5 text-sm text-muted-foreground">
        {mustInclude.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
      {children}
    </div>
  );
}
