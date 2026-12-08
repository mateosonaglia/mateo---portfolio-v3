import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import styles from "./international-marketing.module.css";

export const metadata: Metadata = {
  title: "International Sales, Marketing & Business Development",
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
          <h1>International Sales, Marketing &amp; Business Development</h1>
          <p className={styles.intro}>Developed and presented an international LinkedIn strategy to senior marketing leaders, alongside market research, buyer support, and international sales operations.</p>
          <dl className={styles.facts}>
            <div><dt>Team</dt><dd>International Sales, Marketing &amp; Business Development</dd></div>
            <div><dt>Period</dt><dd>Summer 2025 &amp; Summer 2026</dd></div>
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
          <h2 id="strategy-title">International Go-To-Market &amp; Social Media Strategy</h2>
          <p>Developed an international go-to-market and LinkedIn strategy, including recommendations, a content plan, and visual assets.</p>
          <div className={styles.deliverable}><span>Leadership presentation</span><strong>Presented to senior leaders at The Cheesecake Factory Bakery.</strong></div>
          <p className={styles.scopeNote}>The direction received positive feedback, with selected assets intended for future implementation.</p>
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
            <h3>Customer Materials &amp; Buyer Meetings</h3>
            <div className={styles.materialSummary}>
              <div>
                <p>Developed customer-facing materials and promotional visuals, and supported buyer meetings with teams across the business.</p>
                <ul className={styles.teamList} aria-label="Teams collaborated with">{teams.map(team => <li key={team}>{team}</li>)}</ul>
              </div>
              <a className={styles.materialVisual} href="/images/bakery-promotional-design.webp" target="_blank" rel="noreferrer" aria-label="Open the customer-facing promotional design in a new tab">
                <Image src="/images/bakery-promotional-design.webp" alt="Belgian chocolate single-slice cheesecake promotional visual developed by Mateo for The Cheesecake Factory Bakery" width={1254} height={1254} sizes="(max-width: 740px) 120px, 150px" />
                <span>View design <span aria-hidden="true">↗</span></span>
              </a>
            </div>
          </article>
          <article className={styles.operationsCard}>
            <h3>Sales Operations &amp; Order Workflow</h3>
            <p>Supported international customer orders, invoices, and credits. Created an order-processing workflow and presented a plan to streamline and digitize the process through a searchable internal web resource.</p>
            <div className={styles.projection}><strong>Projected 30% efficiency improvement</strong><p>Estimate based on research, interviews with the teams involved, and a comparison of the current process with the proposed workflow.</p></div>
            <ul className={styles.operationsList} aria-label="International sales operations"><li>Customer orders</li><li>Invoices</li><li>Credits</li></ul>
          </article>
        </div>
      </section>

      <p className={styles.confidentiality}>Additional strategy materials, visual assets, and internal platform details are omitted to respect confidentiality agreements. The frameworks shown are conceptual illustrations recreated for this portfolio.</p>
      <nav className={styles.bottomNav} aria-label="Continue exploring">
        <Link href="/#selected-work"><span aria-hidden="true">←</span> Back to projects</Link>
        <Link href="/#connect">Let&apos;s connect <span aria-hidden="true">→</span></Link>
      </nav>
    </div>
  </div>;
}

