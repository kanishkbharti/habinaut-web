import Link from "next/link";
import { Footer, Nav } from "@/components/Chrome";

export default function NotFound() {
  return (
    <>
      <Nav />
      <main id="main">
        <article className="doc" style={{ textAlign: "center" }}>
          <img src="/img/vega/pointing.webp" alt="" width={140} height={250} style={{ margin: "0 auto 24px", width: 140 }} />
          <h1>Lost in space</h1>
          <p>This page drifted off. Let&apos;s get you back to the ship.</p>
          <p>
            <Link href="/">Back to Habinaut</Link>
          </p>
        </article>
      </main>
      <Footer />
    </>
  );
}
