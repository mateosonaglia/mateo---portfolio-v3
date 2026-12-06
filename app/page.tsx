import Image from "next/image";
import Link from "next/link";
import ProjectPreviews from "./project-previews";

export default function Home() {
  return <div className="portfolio-home">
    <section className="hero shell portfolio-hero">
      <div className="hero-copy">
        <h1>Connecting brands, people, and <em>opportunity.</em></h1>
        <p className="hero-kicker">Brand marketing, partnerships, and business development.</p>
        <p className="hero-lede">I&apos;m Mateo Sonaglia, a marketing and global business student building experience across international strategy, sales, brand marketing, content creation, entrepreneurship, and community leadership.</p>
        <p className="hero-lede">From researching new markets to coordinating restaurant content and leading a student team, each project has taught me to look at both the people and the business behind the work. My approach combines market insight, strong relationships, and creative thinking with organized workflows and the follow-through to turn ideas into projects that deliver results.</p>
        <div className="button-row hero-actions">
          <a className="button button-primary" href="#selected-work">Explore my work <span aria-hidden="true">→</span></a>
          <Link className="button button-secondary" href="/resume">View experience <span aria-hidden="true">→</span></Link>
          <Link className="button button-light" href="/contact">Contact <span aria-hidden="true">→</span></Link>
        </div>
      </div>
      <div className="hero-portrait portfolio-portrait">
        <div className="portrait-frame"><Image src="/images/mateo-headshot.webp" alt="Mateo Sonaglia wearing a navy blazer outdoors" fill priority unoptimized sizes="(max-width: 900px) 90vw, 38vw" /></div>
      </div>
    </section>

    <section className="section shell portfolio-work" id="selected-work">
      <div className="section-heading"><div><p className="eyebrow">Selected work</p><h2>Four projects.<br />Different sides of marketing.</h2></div></div>
      <ProjectPreviews compact />
    </section>

    <section className="section origin-story portfolio-about">
      <div className="shell origin-grid">
        <div><p className="eyebrow light">About me</p><h2>A bit of background.</h2><Link className="text-link light-link" href="/resume">See my full experience</Link></div>
        <div className="story-copy"><p>At Cal Lutheran, studying marketing and global business has gone hand in hand with leading AMA, working with local businesses, and learning how different teams operate.</p><p>Some of the most rewarding work has involved bringing people together: introducing students to industry professionals, planning content with a restaurant owner, or presenting a proposal to a manager.</p><p>Graduating in December 2026, with a focus on building a career in brand marketing, partnerships, and business development. Hospitality, sports, and entertainment are particular interests.</p></div>
      </div>
    </section>

    <section className="section shell closing portfolio-closing"><p className="eyebrow">Get in touch</p><h2>Let&apos;s talk.</h2><p>For projects, collaborations, and career conversations.</p><Link className="button button-primary" href="/contact">Contact Mateo</Link></section>
  </div>;
}
