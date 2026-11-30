/**
 * Offers and process steps, taken word for word from docs/PLAN.md section 3
 * and section 4. Prices are starting prices still being tested; change them
 * here and both the homepage and (in Phase 2) the Services page follow.
 */

export type Offer = {
  name: string;
  summary: string;
  delivery: string;
  priceUsd: string;
  priceInr: string;
  icon: "website" | "assistant" | "automation";
};

export const offers = [
  {
    name: "AI Website Sprint",
    summary:
      "Fast, mobile-first marketing site or landing page, built with AI-assisted coding.",
    delivery: "5 days",
    priceUsd: "$499",
    priceInr: "₹25,000",
    icon: "website",
  },
  {
    name: "AI Assistant Build",
    summary:
      "Chatbot that answers from your own documents, on your site or WhatsApp.",
    delivery: "2 weeks",
    priceUsd: "$1,500",
    priceInr: "₹75,000",
    icon: "assistant",
  },
  {
    name: "Automation Audit + Build",
    summary:
      "Review of manual work, then n8n workflows linking email, CRM and sheets.",
    delivery: "Audit 2 days, build 1–2 weeks",
    priceUsd: "$299 audit",
    priceInr: "₹15,000 audit",
    icon: "automation",
  },
] as const satisfies readonly Offer[];

export const processSteps = [
  { title: "Free call", body: "20 minutes to understand the work you want off your plate." },
  { title: "Fixed quote", body: "One clear price and timeline. No hourly surprises." },
  { title: "Build in days", body: "We build fast with AI-assisted coding and show progress as we go." },
  { title: "Launch and support", body: "We go live with you, then keep it running on a care plan if you want." },
] as const;

/** Tools we use, shown as plain text (never logos). */
export const tools = [
  "Claude",
  "OpenAI",
  "n8n",
  "LangChain",
  "Python",
  "Databricks",
  "Next.js",
] as const;
