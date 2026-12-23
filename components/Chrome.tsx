import Link from "next/link";
import { site } from "@/lib/site";

/** The App Store button. Until the app is live it says "Coming soon". */
export function AppStoreButton({ size = "md" }: { size?: "md" | "lg" }) {
  const style = size === "lg" ? { minHeight: 58, padding: "0 26px", fontSize: 17 } : undefined;
  const apple = (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M16.37 12.6c-.02-2.2 1.8-3.26 1.88-3.31-1.03-1.5-2.62-1.7-3.18-1.73-1.35-.14-2.64.8-3.33.8-.69 0-1.74-.78-2.87-.76-1.47.02-2.83.86-3.59 2.18-1.53 2.66-.39 6.59 1.1 8.74.73 1.05 1.6 2.24 2.73 2.2 1.1-.05 1.51-.71 2.84-.71 1.32 0 1.7.71 2.86.69 1.18-.02 1.93-1.07 2.65-2.13.84-1.22 1.18-2.4 1.2-2.46-.03-.01-2.3-.88-2.32-3.5zM14.2 6.13c.6-.73 1.01-1.75.9-2.76-.87.04-1.92.58-2.54 1.31-.56.65-1.05 1.69-.92 2.68.97.08 1.96-.49 2.56-1.23z" />
    </svg>
  );
  if (!site.appStoreUrl) {
    return (
      <span className="btn btn-soon" style={style} role="note">
        {apple}
        <span className="stack">
          <small>Coming soon to the</small>App Store
        </span>
      </span>
    );
  }
  return (
    <a className="btn btn-gold" style={style} href={site.appStoreUrl} rel="noopener">
      {apple}
      <span className="stack">
        <small>Download on the</small>App Store
      </span>
    </a>
  );
}

export function Nav() {
  return (
    <header className="nav">
      <div className="wrap nav-in">
        <Link href="/" className="brand" aria-label={`${site.name} home`}>
          <img src="/img/app-icon.webp" alt="" width={36} height={36} />
          {site.name}
        </Link>
        <nav className="nav-links" aria-label="Main">
          <a href="/#how-it-works">How it works</a>
          <a href="/#features">Features</a>
          <a href="/#pricing">Pricing</a>
          <a href="/#faq">FAQ</a>
        </nav>
        <AppStoreButton />
      </div>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer-in">
        <p>
          © {new Date().getFullYear()} {site.maker}. {site.name} is made for iPhone.
        </p>
        <nav aria-label="Footer">
          <Link href="/support">Support</Link>
          <Link href="/privacy">Privacy</Link>
          <Link href="/terms">Terms</Link>
          <a href={`mailto:${site.email}`}>{site.email}</a>
        </nav>
      </div>
    </footer>
  );
}
