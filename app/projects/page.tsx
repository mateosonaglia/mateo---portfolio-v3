import ProjectPreviews from "../project-previews";

export default function ProjectsPage() {
  return <>
    <section className="page-hero shell projects-intro"><p className="eyebrow">Selected work</p><h1>Content, campaigns, and the work behind them.</h1><p className="lede">Four projects across brand marketing, partnerships, business development, and team leadership. Each offers a closer look at the work and my role in it.</p></section>
    <div className="portfolio-project-index-band"><section className="shell portfolio-project-index" aria-label="Project previews"><ProjectPreviews /></section></div>
  </>;
}
