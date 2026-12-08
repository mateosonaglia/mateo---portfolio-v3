import Image from "next/image";
import ProjectPreviews from "./project-previews";

export default function Home() {
  return <div className="portfolio-home">
    <section className="hero shell portfolio-hero">
      <div className="hero-copy">
        <h1 className="hero-positioning">Brand marketing{" "}<span>with experience in global business development, partnerships, and <em>content strategy.</em></span></h1>
        <p className="hero-lede">I&apos;m Mateo Sonaglia, a marketing and global business student building a career in brand marketing, partnerships, and business development.</p>
        <p className="hero-lede">My work has taken me from researching international markets and developing and presenting a global marketing strategy to senior leaders at The Cheesecake Factory Bakery to creating content and building partnerships with local businesses. I also lead Cal Lutheran&apos;s American Marketing Association (AMA) chapter and am a co-founder of GETALIKE, a marketing agency that supports local businesses. Each experience has strengthened how I understand a business, work with people, and move projects forward.</p>
        <div className="button-row hero-actions">
          <a className="button button-primary" href="#selected-work">Explore my work <span aria-hidden="true">→</span></a>
          <a className="button button-secondary" href="/Mateo-Sonaglia-Resume.pdf" download>View resume <span aria-hidden="true">→</span></a>
        </div>
        <a className="hero-linkedin" href="https://www.linkedin.com/in/mateo-sonaglia-0b5757264" target="_blank" rel="noopener noreferrer" aria-label="Mateo Sonaglia on LinkedIn (opens in a new tab)">LinkedIn <span aria-hidden="true">↗</span></a>
      </div>
      <figure className="hero-portrait portfolio-portrait">
        <div className="portrait-frame"><Image src="/images/mateo-headshot.webp" alt="Mateo Sonaglia wearing a navy blazer outdoors" fill priority unoptimized sizes="(max-width: 900px) 90vw, 38vw" /></div>
        <figcaption className="portrait-languages"><strong>Trilingual</strong><span>Spanish, English &amp; German</span></figcaption>
      </figure>
    </section>

    <div className="portfolio-work-band"><section className="section shell portfolio-work" id="selected-work">
      <div className="section-heading"><h2>A closer look at my work.</h2></div>
      <ProjectPreviews compact />
    </section></div>

    <div className="portfolio-contact-band"><section className="section shell closing portfolio-closing" id="connect" aria-labelledby="connect-heading">
      <h2 id="connect-heading">Let&apos;s connect.</h2>
      <p>For career opportunities, projects, and collaborations.</p>
      <div className="closing-actions">
        <a className="button button-primary" href="mailto:mateosonaglia12@gmail.com">Email me <span aria-hidden="true">→</span></a>
        <a className="text-link" href="https://www.linkedin.com/in/mateo-sonaglia-0b5757264" target="_blank" rel="noreferrer">Connect on LinkedIn <span aria-hidden="true">↗</span></a>
      </div>
    </section></div>
  </div>;
}
