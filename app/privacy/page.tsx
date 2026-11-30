import type { Metadata } from "next";

import { PagePlaceholder } from "@/components/page-placeholder";

export const metadata: Metadata = {
  title: "Privacy policy",
};

export default function PrivacyPage() {
  return (
    <PagePlaceholder
      title="Privacy policy"
      purpose="Basic trust."
      mustInclude={["Simple privacy policy, linked in the footer"]}
    />
  );
}
