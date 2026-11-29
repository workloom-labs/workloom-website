import type { Metadata } from "next";

import { PagePlaceholder } from "@/components/page-placeholder";

export const metadata: Metadata = {
  title: "About",
};

export default function AboutPage() {
  return (
    <PagePlaceholder
      title="About"
      purpose="Show real people."
      mustInclude={["Founders' photos", "Short bios", "Why we started"]}
    />
  );
}
