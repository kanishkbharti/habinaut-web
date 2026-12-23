import { AppStoreButton, Footer, Nav } from "@/components/Chrome";
import { JsonLd } from "@/components/JsonLd";
import { compare, faqs, features, planets, site } from "@/lib/site";

function Cell({ v, pro }: { v: string | boolean; pro?: boolean }) {
  if (v === true) return <span className={pro ? "yes" : "yes free"} aria-label="Included">✓</span>;
  if (v === false) return <span className="no" aria-label="Not included">–</span>;
  return <>{v}</>;
}

export default function Home() {
  const app = {
    "@context": "https://schema.org",
    "@type": "MobileApplication",
    name: site.name,
    url: site.url,
    description: site.description,
    operatingSystem: "iOS",
    applicationCategory: "LifestyleApplication",
    applicationSubCategory: "Habit tracker and day planner",
    image: `${site.url}/icon-512.png`,
    screenshot: features.map((f) => `${site.url}${f.img}`),
    featureList: compare.flatMap((g) => g.rows.map((r) => r.label)).join(", "),
    author: { "@type": "Person", name: site.maker },
    ...(site.appStoreUrl ? { installUrl: site.appStoreUrl, downloadUrl: site.appStoreUrl } : {}),
    offers: [
      { "@type": "Offer", name: "Free", price: "0", priceCurrency: "USD" },
      { "@type": "Offer", name: "Habinaut Pro, yearly", price: "34.99", priceCurrency: "USD", description: `${site.pricing.trialDays}-day free trial, then billed yearly` },
      { "@type": "Offer", name: "Habinaut Pro, monthly", price: "5.99", priceCurrency: "USD", description: "Billed monthly" },
    ],
  };
  const faq = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
  const web = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: site.name,
    url: site.url,
    publisher: { "@type": "Person", name: site.maker, email: site.email },
  };
  const howTo = {
    "@context": "https://schema.org",
    "@type": "HowTo",
    name: "How Habinaut works",
    step: [
      { "@type": "HowToStep", name: "Plan your day", text: "Write your to-dos, say them out loud, or let Vega build a timed plan." },
      { "@type": "HowToStep", name: "Tick it off", text: "Tick tasks and habits as you go. Trackers count water, steps and focus time." },
      { "@type": "HowToStep", name: "Launch every evening", text: "Your score out of 10 becomes fuel, and the ship flies on to the next planet." },
    ],
  };

  return (
    <>
      <JsonLd data={[app, faq, web, howTo]} />
      <Nav />
      <main id="main">
        <section className="hero" aria-labelledby="hero-title">
          <div className="hero-bg" aria-hidden="true">
            <img src="/img/hero.webp" alt="" width={1280} height={720} fetchPriority="high" />
          </div>
          <div className="wrap hero-grid">
            <div>
              <p className="eyebrow">Habit tracker game · AI day planner</p>
              <h1 id="hero-title">
                The habit tracker that flies you <em>to the stars.</em>
              </h1>
              <p className="lead">
                Plan your day, tick off your habits, and launch every evening. Your score becomes fuel, and your streak flies{" "}
                {site.mascot}&apos;s ship from planet to planet.
              </p>
              <div className="cta-row">
                <AppStoreButton size="lg" />
                <a className="btn btn-ghost" href="#how-it-works">
                  See how it works
                </a>
              </div>
              <p className="fine">Free to start. Habinaut Pro adds the AI planner, Apple Health and more.</p>
            </div>
            <div className="hero-art">
              <img className="vega" src="/img/vega/floating.webp" alt={`${site.mascot}, the Habinaut astronaut`} width={303} height={507} />
            </div>
          </div>
        </section>

        <section id="how-it-works" className="section" aria-labelledby="how-title">
          <div className="wrap">
            <p className="eyebrow">How it works</p>
            <h2 id="how-title" className="h2">
              One small mission a day.
            </h2>
            <p className="lead">Habinaut keeps the planning short and makes finishing your day feel like a launch.</p>
            <ol className="steps" style={{ listStyle: "none", padding: 0 }}>
              <li className="step">
                <div className="num">1</div>
                <h3>Plan your day</h3>
                <p>Write your to-dos like a quick note, say them out loud, or let Vega turn them into a timed plan.</p>
              </li>
              <li className="step">
                <div className="num">2</div>
                <h3>Tick it off</h3>
                <p>Tap to tick tasks and habits. Trackers count glasses of water, steps and focus sessions for you.</p>
              </li>
              <li className="step">
                <div className="num">3</div>
                <h3>Launch every evening</h3>
                <p>Your score out of 10 becomes fuel. Keep the streak going and the ship lands on a new planet.</p>
              </li>
            </ol>
          </div>
        </section>

        <section id="features" className="section" aria-labelledby="features-title" style={{ paddingTop: 0 }}>
          <div className="wrap">
            <p className="eyebrow">Features</p>
            <h2 id="features-title" className="h2">
              Everything your day needs, and a reason to come back.
            </h2>
            <div className="features">
              {features.map((f) => (
                <article className="feature" key={f.title}>
                  <img src={f.img} alt="" width={720} height={640} loading="lazy" />
                  <div className="feature-body">
                    <h3>
                      {f.title}
                      {f.pro && <span className="tag">PRO</span>}
                    </h3>
                    <p>{f.body}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section journey" aria-labelledby="journey-title">
          <div className="wrap center">
            <p className="eyebrow">Your journey</p>
            <h2 id="journey-title" className="h2">
              14 planets across two star systems.
            </h2>
            <p className="lead">
              Every leg takes about 20 logged days. Land on a planet to unlock its cabin room, a souvenir and a postcard of your
              arrival.
            </p>
            <div className="planets" role="list" aria-label="Some of the planets">
              {planets.map((p, i) => (
                <div className={`planet${i >= 8 ? " pro" : ""}`} role="listitem" key={p.id}>
                  <img src={`/img/planets/${p.id}.webp`} alt="" width={104} height={104} loading="lazy" />
                  <span>{p.name}</span>
                </div>
              ))}
            </div>
            <p className="journey-note">The first star system is free. The second opens with Pro.</p>
          </div>
        </section>

        <section id="pricing" className="section" aria-labelledby="pricing-title">
          <div className="wrap">
            <p className="eyebrow">Free and Pro</p>
            <h2 id="pricing-title" className="h2">
              Your habits stay free. Pro plans for you.
            </h2>
            <div className="pricing">
              <table className="table">
                <caption style={{ position: "absolute", left: -9999 }}>
                  What you get on Free and on Habinaut Pro
                </caption>
                <thead>
                  <tr>
                    <th scope="col">
                      <span style={{ position: "absolute", left: -9999 }}>Feature</span>
                    </th>
                    <th scope="col" className="col">
                      FREE
                    </th>
                    <th scope="col" className="col pro">
                      PRO
                    </th>
                  </tr>
                </thead>
                {compare.map((g) => (
                  <tbody key={g.group}>
                    <tr className="group">
                      <th scope="rowgroup" colSpan={3}>
                        {g.group}
                      </th>
                    </tr>
                    {g.rows.map((r) => (
                      <tr key={r.label}>
                        <th scope="row">{r.label}</th>
                        <td className="col">
                          <Cell v={r.free} />
                        </td>
                        <td className="col pro">
                          <Cell v={r.pro} pro />
                        </td>
                      </tr>
                    ))}
                  </tbody>
                ))}
              </table>
              <div className="plans">
                <div className="plan best">
                  <h3>Pro yearly</h3>
                  <p className="price">
                    {site.pricing.yearly} <small>/ year</small>
                  </p>
                  <p>Starts with a {site.pricing.trialDays}-day free trial. Cancel before it ends and you pay nothing.</p>
                </div>
                <div className="plan">
                  <h3>Pro monthly</h3>
                  <p className="price">
                    {site.pricing.monthly} <small>/ month</small>
                  </p>
                  <p>Cancel any month in iPhone Settings.</p>
                </div>
                <p className="fine">{site.pricing.note} Subscriptions renew automatically until you cancel.</p>
              </div>
            </div>
          </div>
        </section>

        <section id="faq" className="section" aria-labelledby="faq-title" style={{ paddingTop: 0 }}>
          <div className="wrap center">
            <p className="eyebrow">FAQ</p>
            <h2 id="faq-title" className="h2">
              Questions, answered.
            </h2>
          </div>
          <div className="wrap">
            <div className="faq">
              {faqs.map((f) => (
                <details key={f.q}>
                  <summary>
                    <h3 style={{ font: "inherit" }}>{f.q}</h3>
                  </summary>
                  <p>{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="section final" aria-labelledby="final-title" style={{ paddingTop: 0 }}>
          <div className="wrap">
            <div className="final-card">
              <img src="/img/vega/celebrating.webp" alt="" width={120} height={165} />
              <h2 id="final-title" className="h2">
                Ready for liftoff?
              </h2>
              <p className="lead">Plan your first mission tonight. Vega is waiting.</p>
              <div className="cta-row">
                <AppStoreButton size="lg" />
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
