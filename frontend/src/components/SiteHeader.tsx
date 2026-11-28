import Link from "next/link";

export default function SiteHeader() {
  return (
    <header className="site-header">
      <Link className="brand" href="/" aria-label="Weather Nerd home">
        <span className="brand-mark" aria-hidden="true">
          <span />
        </span>
        <span>
          weather<span className="brand-light">nerd</span>
        </span>
      </Link>
      <span className="header-note">A little forecast for your day</span>
    </header>
  );
}
