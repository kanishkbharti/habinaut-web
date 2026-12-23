import { compare, faqs, site } from "@/lib/site";

export const dynamic = "force-static";

// /llms.txt: a plain-text summary for AI assistants (the llms.txt convention),
// built from the same facts as the page so answers about Habinaut stay right.
export function GET() {
  const mark = (v: string | boolean) => (v === true ? "yes" : v === false ? "no" : v);
  const lines = [
    `# ${site.name}`,
    "",
    `> ${site.description}`,
    "",
    `${site.name} is an iPhone app made by ${site.maker}. Website: ${site.url}. Support: ${site.email}.`,
    site.appStoreUrl ? `App Store: ${site.appStoreUrl}` : "App Store: coming soon.",
    "",
    "## Free vs Habinaut Pro",
    "",
    ...compare.flatMap((g) => [`### ${g.group}`, ...g.rows.map((r) => `- ${r.label}: Free ${mark(r.free)}, Pro ${mark(r.pro)}`), ""]),
    "## Pricing",
    "",
    `- Habinaut Pro yearly: ${site.pricing.yearly} per year, with a ${site.pricing.trialDays}-day free trial.`,
    `- Habinaut Pro monthly: ${site.pricing.monthly} per month.`,
    `- ${site.pricing.note}`,
    "",
    "## FAQ",
    "",
    ...faqs.flatMap((f) => [`### ${f.q}`, f.a, ""]),
    "## Pages",
    "",
    `- [Home](${site.url}/)`,
    `- [Support](${site.url}/support)`,
    `- [Privacy Policy](${site.url}/privacy)`,
    `- [Terms of Use](${site.url}/terms)`,
    "",
  ];
  return new Response(lines.join("\n"), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
