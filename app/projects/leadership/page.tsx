import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import styles from "./leadership.module.css";

export const metadata: Metadata = {
  title: "AMA | Leadership & Community Building",
  description: "Leading a 50+ member marketing chapter, organizing a New York career trip, and connecting Cal Lutheran students with industry through speaker events, competitions, and partnerships.",
};

const semesterEvents = [
  {
    id: "joergen-aaboe",
    title: "Building a Career in Marketing: From Idea to Impact",
    speaker: "Joergen Aaboe",
    date: "September 2026",
    role: "President · Event Planning & Coordination",
    description: "Brought Joergen Aaboe to campus for a conversation about building a marketing career. Worked with the executive team on speaker coordination, promotion, and event delivery.",
    attendance: "50+ students",
    takeaway: "Students valued the engaging discussion and the reminder that a marketing career does not have to follow a linear path.",
    feedback: "Joergen praised the student engagement, event promotion, and planning.",
    image: "/images/ama-joergen-group.webp",
    alt: "Students and Joergen Aaboe together after the AMA marketing career event",
    width: 2048,
    height: 1536,
    position: "50% 65%",
    link: "https://www.instagram.com/p/Ddpp_04PIWy/",
    extraImage: "/images/ama-joergen-room.webp",
    extraLabel: "View the event room",
  },
  {
    id: "alan-cohen",
    title: "Lessons from the Marketing C-Suite",
    speaker: "Alan Cohen",
    date: "November 2026",
    role: "President · Event Host & Moderator",
    description: "Organized and moderated a fireside chat with former CMO Alan Cohen, working with the executive team and university partners to bring a senior marketing perspective to students.",
    attendance: "About 35 students",
    takeaway: "Students gained practical career insights from a marketing leader who has held CMO roles across multiple companies.",
    feedback: "Alan praised the event’s professionalism, preparation, and the moderation that guided the conversation.",
    image: "/images/ama-alan-group.webp",
    alt: "Alan Cohen, Mateo, and students after the Lessons from the Marketing C-Suite fireside chat",
    width: 2048,
    height: 750,
    position: "50% 50%",
    link: "https://www.instagram.com/p/DgLVqTImN2E/?img_index=1",
    extraImage: "/images/ama-alan-banner.webp",
    extraLabel: "View the event banner",
  },
];

const otherEvents = [
  {
    title: "AMA × Cheesecake Factory Creator Challenge",
    date: "January 29, 2026",
    role: "President · Event Lead",
    image: "/images/creator-challenge.jpg",
    alt: "AMA students and Cheesecake Factory guests at the Creator Challenge",
    description: "Led more than a month of planning with the executive team, university stakeholders, and The Cheesecake Factory’s marketing team. Five student teams pitched Bowls & Bites campaign concepts for Gen Z directly to the company’s CMO and senior marketing leaders.",
    highlights: ["Five student teams", "Winning team invited to develop its concept further", "Positive feedback on creativity and strategic depth"],
    photos: [
      { href: "/images/community-event.jpg", label: "Presentation photo" },
      { href: "/images/ama-event.jpg", label: "Student participation photo" },
    ],
  },
  {
    title: "Life After CLU Alumni Career Panel",
    date: "March 26, 2026",
    role: "President · Event Lead & Co-Moderator",
    image: "/images/leadership.jpg",
    alt: "Cal Lutheran alumni and students at the Life After CLU career panel",
    description: "Led speaker outreach, event coordination, and co-moderation with the executive team. Four alumni shared practical experiences across marketing, sales, account management, and partnerships with approximately 30 students.",
    highlights: ["4 alumni speakers", "Approximately 30 students", "Career advice and alumni connections"],
    photos: [],
  },
  {
    title: "Matthew’s Leadership Forum Collaboration",
    date: "April 23, 2026",
    role: "President · Student Engagement & Promotion",
    image: "/images/networking-event-2.png",
    alt: "Students and industry professionals at Matthew’s Leadership Forum",
    description: "Partnered with Student Senate and Matthew’s Leadership Forum on a campus networking event. Supported student promotion, professional outreach, and event-day coordination with the executive team.",
    highlights: ["50+ students", "25 professionals", "Networking and mentorship"],
    photos: [],
  },
  {
    title: "AMA Marketing Masterclass: Agency vs. In-House Marketing",
    date: "November 6, 2025",
    role: "Vice President · Event Support & Planning",
    image: "/images/ama-community.jpg",
    alt: "AMA Marketing Masterclass attendees",
    description: "Supported planning and delivery of a guest speaker event with Josh Rosen, Founder of TRG Sports & Entertainment, covering sports marketing, brand partnerships, the creator economy, and entrepreneurship.",
    highlights: ["Industry guest speaker", "Agency and in-house career paths", "Executive team collaboration"],
    photos: [],
  },
];

export default function LeadershipPage() {
  return <div className={styles.page}>
    <div className="shell">
      <Link className={styles.backLink} href="/#selected-work"><span aria-hidden="true">←</span> All projects</Link>
      <header className={styles.hero}>
        <div>
          <p className={styles.eyebrow}>American Marketing Association · Cal Lutheran</p>
          <h1>Leadership &amp; Community Building</h1>
          <p className={styles.intro}>Lead a 50+ member chapter and its student executive team, building relationships with industry professionals and university partners. The work spans career trips, speaker events, competitions, promotion, and the planning that brings each experience together.</p>
        </div>
        <a className={styles.chapterLink} href="https://www.instagram.com/amacallutheran/" target="_blank" rel="noreferrer">
          <Image src="/images/ama-logo.png" alt="American Marketing Association logo" width={1024} height={1024} sizes="(max-width: 700px) 64px, 100px" />
          <span>AMA on Instagram <span aria-hidden="true">↗</span></span>
        </a>
      </header>

      <div className={styles.leadershipStrip} aria-label="Leadership experience">
        <div><strong>President</strong><span>January 2026 to Present</span><p>Lead the executive team, chapter programming, partnerships, timelines, and event execution.</p></div>
        <div><strong>Vice President</strong><span>May to December 2025</span><p>Supported the chapter’s relaunch through guest speakers, event planning, member engagement, and internal operations.</p></div>
      </div>

      <nav className={styles.sectionNav} aria-label="AMA project sections">
        <a href="#nyc-career-trip">NYC career trip <span aria-hidden="true">↓</span></a>
        <a href="#semester-events">This semester <span aria-hidden="true">↓</span></a>
        <a href="#more-events">More events <span aria-hidden="true">↓</span></a>
      </nav>

      <section className={styles.trip} id="nyc-career-trip" aria-labelledby="trip-title">
        <a className={styles.tripImage} href="/images/ama-google-career-trip.webp" target="_blank" rel="noreferrer" aria-label="View the AMA New York career trip group photo at Google">
          <Image src="/images/ama-google-career-trip.webp" alt="AMA career trip group visiting Google in New York City" width={1400} height={1050} sizes="(max-width: 900px) 92vw, 50vw" priority />
        </a>
        <div className={styles.tripCopy}>
          <p className={styles.eyebrow}>Featured experience · October 2026</p>
          <h2 id="trip-title">New York City Career Trip</h2>
          <p className={styles.role}>President · Trip Lead · Relationship Building</p>
          <p>Conceived the trip, pitched it to the School of Management dean, and led planning, company outreach, fundraising, promotion, and on-site execution. Brought 10 students and the dean to New York for visits to Hightouch, Ogilvy, Google, the NFL, and Chubb.</p>
          <p>Conversations with senior leaders and early-career professionals offered a firsthand look at how these companies operate and the career paths within them.</p>
          <ul className={styles.organizations} aria-label="Organizations visited">
            {["Hightouch", "Ogilvy", "Google", "NFL", "Chubb"].map(name => <li key={name}>{name}</li>)}
          </ul>
          <p className={styles.tripNote}><strong>Dean’s feedback:</strong> Described the trip as the highlight of his year.</p>
        </div>
        <dl className={styles.tripStats} aria-label="Career trip at a glance">
          <div><dt>Students</dt><dd>10</dd></div>
          <div><dt>Company visits</dt><dd>5</dd></div>
          <div><dt>Joined by</dt><dd className={styles.deanStat}>School of Management Dean</dd></div>
        </dl>
      </section>

      <section className={styles.eventsSection} id="semester-events" aria-labelledby="semester-title">
        <div className={styles.sectionHeading}><h2 id="semester-title">This semester’s speaker events.</h2><span>Fall 2026</span></div>
        <div className={styles.eventGrid}>
          {semesterEvents.map(event => <article className={styles.eventCard} key={event.id}>
            <a className={styles.eventImage} href={event.link} target="_blank" rel="noreferrer" aria-label={`See ${event.title} with ${event.speaker} on Instagram`}>
              <Image src={event.image} alt={event.alt} width={event.width} height={event.height} sizes="(max-width: 700px) 92vw, 45vw" style={{ objectPosition: event.position }} />
              <span className={styles.imageLink} aria-hidden="true">View event ↗</span>
            </a>
            <div className={styles.cardCopy}>
              <p className={styles.date}>{event.date}</p>
              <h3>{event.title}</h3>
              <p className={styles.speaker}>With {event.speaker}</p>
              <p className={styles.role}>{event.role}</p>
              <p>{event.description}</p>
              <div className={styles.eventOutcomes}>
                <p className={styles.attendance}><strong>{event.attendance}</strong><span>Estimated attendance</span></p>
                <p><strong>Student takeaways:</strong> {event.takeaway}</p>
                <p><strong>Speaker feedback:</strong> {event.feedback}</p>
              </div>
              <div className={styles.cardLinks}>
                <a href={event.link} target="_blank" rel="noreferrer">View on Instagram <span aria-hidden="true">↗</span></a>
                <a href={event.extraImage} target="_blank" rel="noreferrer">{event.extraLabel} <span aria-hidden="true">↗</span></a>
              </div>
            </div>
          </article>)}
        </div>
      </section>

      <section className={styles.eventsSection} id="more-events" aria-labelledby="more-title">
        <div className={styles.sectionHeading}><h2 id="more-title">More events &amp; collaborations.</h2></div>
        <div className={styles.eventGrid}>
          {otherEvents.map(event => <article className={styles.compactCard} key={event.title}>
            <a href={event.image} target="_blank" rel="noreferrer" aria-label={`View the ${event.title} photo`}><Image src={event.image} alt={event.alt} width={1200} height={900} sizes="(max-width: 700px) 92vw, 180px" /></a>
            <div className={styles.cardCopy}>
              <p className={styles.date}>{event.date}</p>
              <h3>{event.title}</h3>
              <p className={styles.role}>{event.role}</p>
              <p>{event.description}</p>
              <ul className={styles.highlights}>{event.highlights.map(item => <li key={item}>{item}</li>)}</ul>
              {event.photos.length > 0 && <div className={styles.cardLinks}>{event.photos.map(photo => <a href={photo.href} target="_blank" rel="noreferrer" key={photo.href}>{photo.label} <span aria-hidden="true">↗</span></a>)}</div>}
            </div>
          </article>)}
        </div>
      </section>
      <p className={styles.teamCredit}>Built with a committed executive team and university and industry partners, creating access to professional conversations and practical marketing experience.</p>
      <nav className={styles.bottomNav} aria-label="Continue exploring">
        <Link href="/#selected-work"><span aria-hidden="true">←</span> Back to projects</Link>
        <Link href="/#connect">Let&apos;s connect <span aria-hidden="true">→</span></Link>
      </nav>
    </div>
  </div>;
}
