import type { Metadata } from "next";
import { Doc } from "@/components/Doc";
import { readDoc } from "@/lib/markdown";

export const metadata: Metadata = {
  title: "Terms of Use",
  description: "The terms for using Habinaut and Habinaut Pro subscriptions.",
  alternates: { canonical: "/terms" },
};

export default function Terms() {
  return <Doc blocks={readDoc("terms.md")} />;
}
