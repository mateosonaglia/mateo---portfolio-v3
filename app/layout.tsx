import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";
import "./color-study.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://mateosonaglia.com"),
  title: { default: "Mateo Sonaglia | Brand Marketing, Partnerships & Business Development", template: "%s | Mateo Sonaglia" },
  description: "Selected work by Mateo Sonaglia across brand marketing, content production, partnerships, and business development. Explore projects with local businesses, The Cheesecake Factory Bakery, and the American Marketing Association.",
  openGraph: { title: "Mateo Sonaglia | Brand Marketing, Partnerships & Business Development", description: "Brand marketing, partnerships, and business development.", url: "https://mateosonaglia.com", siteName: "Mateo Sonaglia", type: "website", images: [{ url: "https://mateosonaglia.com/og.png", width: 1536, height: 1024, alt: "Mateo Sonaglia, brand marketing, partnerships, and business development" }] },
  twitter: { card: "summary_large_image", title: "Mateo Sonaglia | Brand Marketing, Partnerships & Business Development", description: "Brand marketing, partnerships, and business development.", images: ["https://mateosonaglia.com/og.png"] },
};

const nav = [
  ["Home", "/"],
  ["Projects", "/#selected-work"],
  ["Resume", "/Mateo-Sonaglia-Resume.pdf"],
  ["Contact", "/#connect"],
];

function NavigationLinks() {
  return nav.map(([label, href]) => href.endsWith(".pdf")
    ? <a href={href} download key={href}>{label}</a>
    : <Link href={href} key={href}>{label}</Link>);
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <a className="skip-link" href="#main-content">Skip to content</a>
        <header className="site-header shell">
          <Link className="brand" href="/" aria-label="Mateo Sonaglia, home"><span className="brand-dot" /><strong>Mateo<br />Sonaglia</strong><span className="brand-role">Brand Marketing<br />&amp; Business Development</span></Link>
          <nav aria-label="Main navigation"><NavigationLinks /></nav>
          <Link className="header-contact" href="mailto:mateosonaglia12@gmail.com">Email me</Link>
        </header>
        <main id="main-content">{children}</main>
        <footer className="site-footer">
          <div className="shell footer-grid">
            <div className="footer-identity"><Link className="footer-name" href="/">Mateo Sonaglia</Link><p>Brand marketing and business development.</p></div>
            <div><b>Navigate</b><NavigationLinks /></div>
            <div><b>Connect</b><a href="mailto:mateosonaglia12@gmail.com">Email</a><a href="https://www.linkedin.com/in/mateo-sonaglia-0b5757264" target="_blank" rel="noreferrer">LinkedIn</a></div>
          </div>
          <div className="shell footer-bottom"><span>© 2026 Mateo Sonaglia</span></div>
        </footer>
      </body>
    </html>
  );
}
