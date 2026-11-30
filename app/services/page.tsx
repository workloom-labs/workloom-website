import type { Metadata } from "next";

import { PagePlaceholder } from "@/components/page-placeholder";

export const metadata: Metadata = {
  title: "Services",
};

export default function ServicesPage() {
  return (
    <PagePlaceholder
      title="Services"
      purpose="One section per offer."
      mustInclude={[
        "What's included",
        "Timeline",
        "Starting price",
        "An example",
        "Call button",
      ]}
    />
  );
}
