import { PagePlaceholder } from "@/components/page-placeholder";
import { siteConfig } from "@/lib/site";

export default function HomePage() {
  return (
    <PagePlaceholder
      title={siteConfig.name}
      purpose="Turn a visitor into a booked call."
      mustInclude={[
        "Hero: headline, who it's for, “Book a call” and “See our work” buttons",
        "The problem: three short pains",
        "Three offer cards with timelines and “from” prices",
        "How we work in four steps",
        "Live demos: site chatbot and project cards",
        "Tools we use (as text)",
        "FAQ",
        "Final call-to-action band",
      ]}
    />
  );
}
