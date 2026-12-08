"use client";

import Image from "next/image";
import { useRef, useState, type KeyboardEvent, type TouchEvent } from "react";
import styles from "./trip-carousel.module.css";

const photos = [
  { src: "/images/ama-google-career-trip.webp", caption: "Google", alt: "AMA students and the Dean visiting Google in New York City", width: 1400, height: 1050 },
  { src: "/images/ama-nyc-ogilvy-welcome.webp", caption: "A welcome from Ogilvy", alt: "Cal Lutheran students and the Dean beside Ogilvy’s welcome display", width: 1600, height: 1200 },
  { src: "/images/ama-nyc-ogilvy-panelists.webp", caption: "Meeting the team at Ogilvy", alt: "AMA students with the panelists at Ogilvy", width: 1600, height: 1200 },
  { src: "/images/ama-nyc-hightouch.webp", caption: "Hightouch", alt: "The career trip group with the Dean at Hightouch", width: 1600, height: 1200 },
  { src: "/images/ama-nyc-chubb.webp", caption: "Conversations at Chubb", alt: "Cal Lutheran students with an industry professional during the Chubb visit", width: 1200, height: 1600 },
  { src: "/images/ama-nyc-nfl-group.webp", caption: "Inside the NFL", alt: "Students and the Dean together at the NFL’s New York offices", width: 1600, height: 1104 },
  { src: "/images/ama-nyc-nfl-session.webp", caption: "Learning together at the NFL", alt: "The Dean and students in the NFL’s meeting room before a career conversation", width: 1600, height: 1200 },
  { src: "/images/ama-nyc-nfl-portrait.webp", caption: "A memorable stop at the NFL", alt: "Mateo beside the NFL sign during the career trip", width: 900, height: 1600 },
];

export default function TripCarousel() {
  const [active, setActive] = useState(0);
  const touchStart = useRef<{ x: number; y: number } | null>(null);
  const swiped = useRef(false);
  const photo = photos[active];

  function move(direction: number) {
    setActive(index => (index + direction + photos.length) % photos.length);
  }

  function handleKey(event: KeyboardEvent<HTMLElement>) {
    if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
      event.preventDefault();
      move(event.key === "ArrowRight" ? 1 : -1);
    }
  }

  function finishSwipe(event: TouchEvent<HTMLAnchorElement>) {
    const start = touchStart.current;
    const end = event.changedTouches[0];
    touchStart.current = null;
    if (!start || !end) return;
    const dx = end.clientX - start.x;
    const dy = end.clientY - start.y;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) {
      swiped.current = true;
      event.preventDefault();
      move(dx < 0 ? 1 : -1);
    }
  }

  return <div className={styles.carousel} role="region" aria-roledescription="carousel" aria-label="New York career trip photos">
    <a className={styles.stage} href={photo.src} target="_blank" rel="noreferrer"
      aria-label={`Open full photo: ${photo.caption}`} onKeyDown={handleKey}
      onTouchStart={event => {
        const touch = event.touches[0];
        swiped.current = false;
        touchStart.current = touch ? { x: touch.clientX, y: touch.clientY } : null;
      }} onTouchEnd={finishSwipe} onTouchCancel={() => { touchStart.current = null; }}
      onClick={event => { if (swiped.current) { event.preventDefault(); swiped.current = false; } }}>
      <Image key={photo.src} src={photo.src} alt={photo.alt} width={photo.width} height={photo.height}
        sizes="(max-width: 900px) 92vw, 50vw" priority={active === 0} />
      <span className={styles.expand} aria-hidden="true">View full photo ↗</span>
    </a>
    <div className={styles.controls}>
      <p className={styles.caption} aria-live="polite" aria-atomic="true"><strong>{photo.caption}</strong><span>{active + 1} / {photos.length}</span></p>
      <div className={styles.arrows}>
        <button type="button" onClick={() => move(-1)} onKeyDown={handleKey} aria-label="Previous trip photo"><span aria-hidden="true">←</span></button>
        <button type="button" onClick={() => move(1)} onKeyDown={handleKey} aria-label="Next trip photo"><span aria-hidden="true">→</span></button>
      </div>
    </div>
    <div className={styles.thumbnails} aria-label="Choose a trip photo">
      {photos.map((item, index) => <button type="button" key={item.src} onClick={() => setActive(index)}
        onKeyDown={handleKey} aria-label={`Show photo ${index + 1}: ${item.caption}`} aria-pressed={active === index}>
        <Image src={item.src} alt="" width={80} height={60} sizes="56px" />
      </button>)}
    </div>
  </div>;
}
