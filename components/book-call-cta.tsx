import Link from "next/link";

import { buttonVariants } from "@/components/ui/button";
import { siteConfig } from "@/lib/site";

/**
 * Closing call-to-action band. Rendered once in the root layout so every page
 * ends with the "Book a free 20-minute call" button (hard rule in docs/PLAN.md).
 */
export function BookCallCta() {
  return (
    <section aria-label="Book a call" className="px-4 py-16">
      <div className="glass reveal relative mx-auto max-w-6xl overflow-hidden rounded-3xl px-6 py-12 text-center sm:px-12 sm:py-16">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 left-1/2 size-72 -translate-x-1/2 rounded-full bg-glow-violet/40 blur-3xl"
        />
        <p className="relative text-2xl font-semibold tracking-tight text-balance sm:text-4xl">
          Want to see what we could{" "}
          <span className="text-magic">build for you?</span>
        </p>
        <Link
          href={siteConfig.bookCall.href}
          className={buttonVariants({
            size: "lg",
            className: "btn-glow relative mt-8 h-12 rounded-full px-6 text-base",
          })}
        >
          {siteConfig.bookCall.label}
        </Link>
      </div>
    </section>
  );
}
