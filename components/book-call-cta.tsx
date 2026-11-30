import Link from "next/link";

import { buttonVariants } from "@/components/ui/button";
import { siteConfig } from "@/lib/site";

/**
 * Closing call-to-action band. Rendered once in the root layout so every page
 * ends with the "Book a free 20-minute call" button (hard rule in docs/PLAN.md).
 */
export function BookCallCta() {
  return (
    <section aria-label="Book a call" className="bg-muted">
      <div className="mx-auto flex max-w-5xl flex-col items-start gap-4 px-4 py-12 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-lg font-medium">Want to see what we could build for you?</p>
        <Link
          href={siteConfig.bookCall.href}
          className={buttonVariants({ size: "lg" })}
        >
          {siteConfig.bookCall.label}
        </Link>
      </div>
    </section>
  );
}
