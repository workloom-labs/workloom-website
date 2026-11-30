import Link from "next/link";
import {
  ArrowRightIcon,
  BotIcon,
  ClockIcon,
  GlobeIcon,
  WorkflowIcon,
} from "lucide-react";

import { HeroOrb } from "@/components/hero-orb";
import { TiltCard } from "@/components/tilt-card";
import { buttonVariants } from "@/components/ui/button";
import { offers, processSteps, tools, type Offer } from "@/lib/offers";
import { siteConfig } from "@/lib/site";

const offerIcons: Record<Offer["icon"], typeof GlobeIcon> = {
  website: GlobeIcon,
  assistant: BotIcon,
  automation: WorkflowIcon,
};

export default function HomePage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="relative mx-auto grid w-full max-w-6xl items-center gap-6 px-4 pt-14 pb-10 sm:pt-20 lg:grid-cols-[1.1fr_1fr] lg:pt-24">
        <div>
          <p className="rise glass inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-medium text-muted-foreground sm:text-sm">
            <span className="size-1.5 rounded-full bg-glow-cyan shadow-[0_0_8px_var(--glow-cyan)]" />
            AI agents · Automations · Websites
          </p>
          <h1 className="mt-6 text-4xl leading-[1.05] font-semibold sm:text-5xl lg:text-6xl">
            We build <span className="text-magic">AI agents, automations and websites</span>{" "}
            for small businesses
          </h1>
          <p className="rise mt-6 max-w-xl text-lg text-muted-foreground [animation-delay:150ms]">
            Live in days, not months.
          </p>
          <div className="rise mt-8 flex flex-col gap-3 [animation-delay:300ms] sm:flex-row">
            <Link
              href={siteConfig.bookCall.href}
              className={buttonVariants({
                size: "lg",
                className: "btn-glow h-12 rounded-full px-6 text-base",
              })}
            >
              {siteConfig.bookCall.label}
            </Link>
            <Link
              href="/work"
              className={buttonVariants({
                variant: "outline",
                size: "lg",
                className: "group h-12 rounded-full px-6 text-base",
              })}
            >
              See our work
              <ArrowRightIcon className="transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
        <HeroOrb className="mx-auto aspect-square w-full max-w-[320px] sm:max-w-[420px] lg:max-w-[520px]" />
      </section>

      {/* 6. Tools we use (text only) */}
      <section aria-label="Tools we use" className="tool-ring-stage">
        <ul
          className="tool-ring"
          style={{ "--n": tools.length * 2 } as React.CSSProperties}
        >
          {/* Two laps of the list so the ring looks full; the second is hidden from screen readers. */}
          {[...tools, ...tools].map((tool, i) => (
            <li
              key={i}
              aria-hidden={i >= tools.length ? true : undefined}
              style={{ "--i": i } as React.CSSProperties}
              className="glass rounded-full text-base font-medium sm:text-lg"
            >
              {tool}
            </li>
          ))}
        </ul>
      </section>

      {/* 3. Offers */}
      <section className="mx-auto w-full max-w-6xl px-4 py-20">
        <h2 className="reveal text-3xl font-semibold sm:text-4xl">
          Three ways we <span className="text-magic">take work off your plate</span>
        </h2>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {offers.map((offer) => {
            const Icon = offerIcons[offer.icon];
            return (
              <div key={offer.name} className="reveal">
              <TiltCard className="glass h-full rounded-2xl">
                <div className="flex h-full flex-col p-6">
                  <span className="flex size-11 items-center justify-center rounded-xl bg-accent text-primary shadow-[0_0_24px_-6px_var(--glow-violet)]">
                    <Icon className="size-5" />
                  </span>
                  <h3 className="mt-5 text-xl font-semibold">{offer.name}</h3>
                  <p className="mt-2 flex-1 text-muted-foreground">{offer.summary}</p>
                  <p className="mt-6 flex items-center gap-2 text-sm text-muted-foreground">
                    <ClockIcon className="size-4" />
                    {offer.delivery}
                  </p>
                  <p className="mt-2 text-sm">
                    From <span className="font-semibold">{offer.priceUsd}</span>
                    <span className="text-muted-foreground"> · {offer.priceInr}</span>
                  </p>
                </div>
              </TiltCard>
              </div>
            );
          })}
        </div>
      </section>

      {/* 4. How we work */}
      <section className="mx-auto w-full max-w-6xl px-4 py-12">
        <h2 className="reveal text-3xl font-semibold sm:text-4xl">How we work</h2>
        <ol className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {processSteps.map((step, i) => (
            <li key={step.title} className="reveal relative">
              <span className="text-magic text-5xl font-semibold">0{i + 1}</span>
              <h3 className="mt-3 text-lg font-semibold">{step.title}</h3>
              <p className="mt-1 text-muted-foreground">{step.body}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* Sections still to write (Phase 1 copy, Phase 2 build). */}
      <section className="mx-auto w-full max-w-6xl px-4 py-12">
        <div className="glass reveal rounded-2xl p-6 text-sm text-muted-foreground">
          <p className="font-medium text-foreground">Placeholder: still to come</p>
          <ul className="mt-2 list-disc space-y-1 pl-5">
            <li>The problem: three short pains</li>
            <li>Live demos: site chatbot and project cards</li>
            <li>FAQ: price, timeline, who owns the code, after launch</li>
          </ul>
        </div>
      </section>
    </>
  );
}
