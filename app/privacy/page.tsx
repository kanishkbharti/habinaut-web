import type { Metadata } from "next";
import { Doc } from "@/components/Doc";
import { readDoc } from "@/lib/markdown";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "What Habinaut collects, why, where it goes and how to delete it. No ads, no tracking, and your data is never sold.",
  alternates: { canonical: "/privacy" },
};

export default function Privacy() {
  return <Doc blocks={readDoc("privacy-policy.md")} />;
}
