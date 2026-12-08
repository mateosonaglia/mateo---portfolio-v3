import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import styles from "./local-brand-growth.module.css";

export const metadata: Metadata = {
  title: "SOM-thing Local | Community & Local Brand Growth",
  description: "Leading seven student ambassadors, building local business partnerships, and guiding content strategy and production for SOM-thing Local.",
};

const campaigns = [
  {
    "name": "Crawford’s Social",
    "image": "/images/local-crawfords-social.webp",
    "link": "https://www.instagram.com/reel/Dgl5H6MtBcY/"
  },
  {
    "name": "Brazzos Pizza",
    "image": "/images/local-brazzos-pizza.webp",
    "link": "https://www.instagram.com/p/DgTytgchaV4/"
  },
  {
    "name": "3 Amigos",
    "image": "/images/three-amigos.png",
    "link": "https://www.instagram.com/p/DXGOGH3iGDF/"
  },
  {
    "name": "Five07",
    "image": "/images/local-five07.png",
    "link": "https://www.instagram.com/p/DRbWmDxgIjr/"
  },
  {
    "name": "Carrara Pastries",
    "image": "/images/local-carrara-pastries.png",
    "link": "https://www.instagram.com/reel/DZWjJhFE-ye/"
  },
  {
    "name": "Honey Cup Coffee",
    "image": "/images/local-honey-cup.webp",
    "link": "https://www.instagram.com/p/DfjEQPOFcd7/"
  },
  {
    "name": "Purrlandia",
    "image": "/images/local-purrlandia.png",
    "link": "https://www.instagram.com/p/DTcBxw4lvVh/"
  },
  {
    "name": "Breakers Sports Bar & Grill",
    "image": "/images/local-breakers.png",
    "link": "https://www.instagram.com/p/DYydKOejl1x/"
  },
  {
    "name": "Ubatuba Açaí",
    "image": "/images/local-ubatuba-acai.png",
    "link": "https://www.instagram.com/p/DXTLz9AkaNI/"
  },
  {
    "name": "Imperial Garden",
    "image": "/images/local-imperial-garden.webp",
    "link": "https://www.instagram.com/p/DbzTpqij5E7/"
  }
];

const responsibilities = [
  {
    title: "Business Partnerships",
    copy: "Build relationships with local businesses, coordinate outreach, and align each feature with the partner’s goals.",
  },
  {
    title: "Content Strategy",
    copy: "Define the direction, format, and interview approach for stories that connect with a student audience.",
  },
  {
    title: "Creative Direction",
    copy: "Guide interviews, filming, and visual storytelling so each business has its own voice within a consistent series.",
  },
  {
    title: "Team & Production",
    copy: "Lead seven ambassadors, coordinate filming schedules and editing handoffs, and follow projects through to publication.",
  },
];

export default function LocalGrowthPage() {
  return <div className={styles.page}>
    <div className="shell">
      <Link className={styles.backLink} href="/#selected-work"><span aria-hidden="true">←</span> All projects</Link>
      <header className={styles.hero}>
        <div>
          <p className={styles.eyebrow}>SOM-thing Local</p>
          <h1>Community &amp; Local Brand Growth</h1>
          <p className={styles.intro}>Lead a team of seven student ambassadors and partner with local businesses to turn their stories into short videos. The work combines business outreach, content strategy, creative direction, and production planning to connect local partners with the Cal Lutheran community.</p>
          <dl className={styles.facts}>
            <div><dt>Role</dt><dd>Project Leader</dd></div>
            <div><dt>Team</dt><dd>7 student ambassadors</dd></div>
            <div><dt>Initiative</dt><dd>School of Management Brand Ambassadors</dd></div>
          </dl>
        </div>
        <div className={styles.logo}>
          <Image src="/images/somba-logo.jpg" alt="School of Management Brand Ambassadors logo" width={800} height={800} sizes="(max-width: 700px) 72px, 180px" priority />
        </div>
      </header>

      <section className={styles.roleSection} aria-labelledby="role-title">
        <div className={styles.sectionHeading}>
          <h2 id="role-title">Leading the work from outreach to publication.</h2>
          <a className={styles.textLink} href="#local-videos">Explore the videos <span aria-hidden="true">↓</span></a>
        </div>
        <div className={styles.roleGrid}>
          {responsibilities.map(role => <article key={role.title}>
            <h3>{role.title}</h3>
            <p>{role.copy}</p>
          </article>)}
        </div>
      </section>

      <section className={styles.workSection} id="local-videos" aria-labelledby="videos-title">
        <div className={styles.galleryHeading}>
          <h2 id="videos-title">Local businesses, in focus.</h2>
          <span>{campaigns.length} videos from the series</span>
        </div>
        <p className={styles.credit}>Produced collaboratively by the SOMBA team. My role spans project leadership, partnerships, content strategy, and creative direction, with hands-on editing on select pieces.</p>
        <div className={styles.reelGrid}>
          {campaigns.map(campaign => <a className={styles.reelCard} href={campaign.link} target="_blank" rel="noreferrer" key={campaign.name} aria-label={`Watch the ${campaign.name} video on Instagram in a new tab`}>
            <div className={styles.reelPreview}>
              <Image src={campaign.image} alt={`SOM-thing Local video thumbnail featuring ${campaign.name}`} width={900} height={1200} sizes="(max-width: 700px) 46vw, (max-width: 1100px) 30vw, 20vw" />
              <span className={styles.playButton} aria-hidden="true">▶</span>
            </div>
            <div className={styles.reelCopy}>
              <h3>{campaign.name}</h3>
              <strong>Watch video <span aria-hidden="true">↗</span></strong>
            </div>
          </a>)}
        </div>
      </section>

      <section className={styles.impact} aria-labelledby="impact-title">
        <h2 id="impact-title">What the project delivers.</h2>
        <ul>
          <li>A repeatable format for local business stories</li>
          <li>Partnerships connecting businesses with campus audiences</li>
          <li>A student team working through planning, production, and publication</li>
        </ul>
      </section>
      <nav className={styles.bottomNav} aria-label="Continue exploring">
        <Link href="/#selected-work"><span aria-hidden="true">←</span> Back to projects</Link>
        <Link href="/#connect">Let&apos;s connect <span aria-hidden="true">→</span></Link>
      </nav>
    </div>
  </div>;
}
