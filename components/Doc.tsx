import { Footer, Nav } from "@/components/Chrome";
import type { Block } from "@/lib/markdown";

export function Doc({ blocks }: { blocks: Block[] }) {
  return (
    <>
      <Nav />
      <main id="main">
        <article className="doc">
          {blocks.map((b, i) => {
            if (b.kind === "h1") return <h1 key={i}>{b.text}</h1>;
            if (b.kind === "h2") return <h2 key={i}>{b.text}</h2>;
            if (b.kind === "meta") return <p key={i} className="meta">{b.text}</p>;
            return <p key={i}>{b.text}</p>;
          })}
        </article>
      </main>
      <Footer />
    </>
  );
}
