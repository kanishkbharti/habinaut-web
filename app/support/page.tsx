import type { Metadata } from "next";
import { Footer, Nav } from "@/components/Chrome";
import { JsonLd } from "@/components/JsonLd";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Support",
  description: "Get help with Habinaut: contact support, restore or cancel Habinaut Pro, and delete your account.",
  alternates: { canonical: "/support" },
};

const help = [
  {
    q: "How do I restore Habinaut Pro on a new phone?",
    a: "Sign in with the same Apple ID, open Habinaut, then go to Settings and tap Restore purchases.",
  },
  {
    q: "How do I cancel Habinaut Pro?",
    a: "Open iPhone Settings, tap your name, then Subscriptions, and choose Habinaut. Deleting the app or your account doesn't cancel a subscription.",
  },
  {
    q: "How do I get a refund?",
    a: "Refunds are handled by Apple. Request one at reportaproblem.apple.com.",
  },
  {
    q: "How do I delete my account and data?",
    a: "In Habinaut, go to Settings, then Account, then Delete account. This removes your account and backed-up data straight away. To clear only this phone, use Erase data on this phone.",
  },
  {
    q: "Apple Health goals aren't filling in.",
    a: "Open iPhone Settings, then Health, then Data Access & Devices, choose Habinaut and turn on the data types you want. Health tracking is part of Habinaut Pro.",
  },
  {
    q: "Reminders or alarms don't ring.",
    a: "Check that notifications are allowed for Habinaut in iPhone Settings. For alarms that ring on Silent, allow Alarms for Habinaut when iOS asks.",
  },
];

export default function Support() {
  const ld = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: help.map((h) => ({ "@type": "Question", name: h.q, acceptedAnswer: { "@type": "Answer", text: h.a } })),
  };
  return (
    <>
      <JsonLd data={ld} />
      <Nav />
      <main id="main">
        <article className="doc">
          <h1>Support</h1>
          <p className="meta">We read every message.</p>
          <p>
            Email <a href={`mailto:${site.email}`}>{site.email}</a> with what happened and, if you can, a screenshot. Include your
            iPhone model and iOS version for anything that looks like a bug.
          </p>
          {help.map((h) => (
            <section key={h.q}>
              <h2>{h.q}</h2>
              <p>{h.a}</p>
            </section>
          ))}
        </article>
      </main>
      <Footer />
    </>
  );
}
