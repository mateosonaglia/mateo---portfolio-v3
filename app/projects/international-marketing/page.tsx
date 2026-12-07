import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import styles from "./international-marketing.module.css";

export const metadata: Metadata = {
  title: "International Marketing & Sales",
  description: "International market research, a LinkedIn strategy presented to senior marketing leaders, and sales operations work at The Cheesecake Factory Bakery.",
};

const markets = ["Asia", "Middle East", "Europe", "Latin America"];
const teams = ["Sales", "Marketing", "Operations", "Logistics", "Technical services"];

const research = [
  {
    title: "Market & consumer research",
    description: "Researched international markets, competitors, and consumer trends. Analyzed survey responses and retail trends to identify product and customer opportunities.",
    image: "/images/market-analysis.png",
    alt: "Conceptual matrix illustrating competitive positioning by price and quality",
    width: 1800,
    height: 1025,
    action: "View positioning framework",
  },
  {
    title: "Product & pricing recommendations",
    description: "Compared product formats, price positioning, and perceived value to support sales and marketing recommendations for different markets.",
    image: "/images/pricing-strategy.png",
    alt: "Conceptual overview of pricing considerations for different product formats",
    width: 1536,
    height: 1024,
    action: "View pricing framework",
  },
];

export default function InternationalPage() {
  return <div className={styles.page}>
    <div className="shell">
      <Link className={styles.backLink} href="/#selected-work"><span aria-hidden="true">←</span> All projects</Link>

      <header className={styles.hero}>
        <div>
          <p className={styles.eyebrow}>The Cheesecake Factory Bakery</p>
          <h1>International Marketing &amp; Sales Operations</h1>
          <p className={styles.intro}>Developed and presented an international LinkedIn strategy to senior marketing leaders, alongside market research, buyer support, and international sales operations.</p>
          <dl className={styles.facts}>
            <div><dt>Team</dt><dd>International Sales, Marketing &amp; Business Development</dd></div>
            <div><dt>Period</dt><dd>Summer to November 2026</dd></div>
          </dl>
        </div>
        <figure className={styles.photo}>
          <Image src="/images/cheesecake-overview.jpg" alt="Mateo in front of a Cheesecake Factory restaurant" width={1039} height={1800} priority sizes="(max-width: 740px) 94vw, 240px" />
        </figure>
      </header>

      <nav className={styles.sectionNav} aria-label="Case study sections">
        <a href="#international-strategy">Strategy <span aria-hidden="true">↓</span></a>
        <a href="#market-research">Market research <span aria-hidden="true">↓</span></a>
        <a href="#sales-support">Sales &amp; collaboration <span aria-hidden="true">↓</span></a>
      </nav>

      <section className={styles.featured} id="international-strategy" aria-labelledby="strategy-title">
        <div className={styles.strategyCopy}>
          <p className={styles.eyebrow}>Featured work</p>
          <h2 id="strategy-title">International go-to-market &amp; social media strategy</h2>
          <p>Developed an international LinkedIn strategy informed by market research, with recommendations for brand positioning, content themes, and international audience engagement.</p>
          <div className={styles.deliverable}><span>Key deliverable</span><strong>Strategy proposal presented to senior marketing leaders.</strong></div>
          <p className={styles.scopeNote}>The work focused on strategy and recommendations. Rollout was outside the project timeline.</p>
        </div>
        <a className={styles.featuredVisual} href="/images/linkedin-framework.png" target="_blank" rel="noreferrer" aria-label="Open the illustrative LinkedIn framework in a new tab">
          <Image src="/images/linkedin-framework.png" alt="Illustrative LinkedIn content framework with product, brand, market, and educational themes" width={1536} height={1024} sizes="(max-width: 900px) 90vw, 44vw" />
          <span>View illustrative framework <span aria-hidden="true">↗</span></span>
        </a>
      </section>

      <section className={styles.supportingSection} id="market-research" aria-labelledby="research-title">
        <div className={styles.sectionHeading}>
          <h2 id="research-title">Research behind the recommendations.</h2>
          <div className={styles.markets} aria-label="Markets researched">{markets.map(market => <span key={market}>{market}</span>)}</div>
        </div>
        <div className={styles.researchGrid}>
          {research.map(item => <article className={styles.researchCard} key={item.title}>
            <a className={styles.researchVisual} href={item.image} target="_blank" rel="noreferrer" aria-label={item.action + " in a new tab"}>
              <Image src={item.image} alt={item.alt} width={item.width} height={item.height} sizes="(max-width: 740px) 90vw, 44vw" />
              <span>{item.action} <span aria-hidden="true">↗</span></span>
            </a>
            <div className={styles.cardCopy}><h3>{item.title}</h3><p>{item.description}</p></div>
          </article>)}
        </div>
      </section>

      <section className={styles.supportingSection} id="sales-support" aria-labelledby="sales-title">
        <div className={styles.sectionHeading}><h2 id="sales-title">Sales support &amp; team collaboration.</h2></div>
        <div className={styles.operationsGrid}>
          <article className={styles.teamCard}>
            <h3>Customer materials &amp; buyer meetings</h3>
            <p>Developed customer-facing materials and supported buyer meetings in collaboration with teams across the business.</p>
            <ul className={styles.teamList} aria-label="Teams collaborated with">{teams.map(team => <li key={team}>{team}</li>)}</ul>
          </article>
          <article className={styles.operationsCard}>
            <h3>Sales operations &amp; order workflow</h3>
            <p>Supported international customer orders, invoices, and credits. Created an order-processing workflow and presented it to the team manager.</p>
            <ul className={styles.operationsList} aria-label="International sales operations"><li>Customer orders</li><li>Invoices</li><li>Credits</li></ul>
          </article>
        </div>
      </section>

      <p className={styles.confidentiality}>Frameworks are conceptual illustrations recreated for this portfolio. Internal data, exact pricing, customer information, and unreleased strategy have been omitted.</p>
      <nav className={styles.bottomNav} aria-label="Continue exploring">
        <Link href="/#selected-work"><span aria-hidden="true">←</span> Back to projects</Link>
        <Link href="/#connect">Let&apos;s connect <span aria-hidden="true">→</span></Link>
      </nav>
    </div>
  </div>;
}
