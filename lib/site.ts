import type { Route } from "next";

type NavItem = {
  label: string;
  href: Route;
};

export const siteConfig = {
  name: "Workloom Labs",
  description:
    "We build AI agents, automations and websites for small businesses — live in days, not months.",
  mainNav: [
    { label: "Services", href: "/services" },
    { label: "Work", href: "/work" },
    { label: "About", href: "/about" },
    { label: "Contact", href: "/contact" },
  ],
  legalNav: [
    { label: "Privacy", href: "/privacy" },
    { label: "Terms", href: "/terms" },
  ],
  // Points at the Contact page until the Cal.com embed lands in Phase 3.
  bookCall: {
    label: "Book a free 20-minute call",
    href: "/contact",
  },
} as const satisfies {
  name: string;
  description: string;
  mainNav: readonly NavItem[];
  legalNav: readonly NavItem[];
  bookCall: NavItem;
};
