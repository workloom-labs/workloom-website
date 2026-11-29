import type { Metadata } from "next";

import { PagePlaceholder } from "@/components/page-placeholder";

export const metadata: Metadata = {
  title: "Contact",
};

export default function ContactPage() {
  return (
    <PagePlaceholder
      title="Contact"
      purpose="Make booking easy."
      mustInclude={[
        "Cal.com booking",
        "Short form",
        "Email",
        "WhatsApp",
        "Reply-time promise",
      ]}
    />
  );
}
