import Image from "next/image";
import Link from "next/link";
import { projects } from "./project-data";

export default function ProjectPreviews() {
  return <div className="portfolio-projects">
    {projects.map((project) => <Link
      className={`portfolio-project${project.external ? " agency-project" : ""}${project.href === "/projects/leadership" ? " leadership-project" : ""}${project.href === "/projects/international-marketing" ? " bakery-project" : ""}`}
      href={project.href}
      key={project.href}
      {...(project.external ? { target: "_blank", rel: "noreferrer" } : {})}
    >
      <div className="portfolio-project-visual">
        {project.image
          ? <Image src={project.image} alt={project.alt} fill sizes="(max-width: 600px) 94vw, (max-width: 980px) 46vw, (max-width: 1556px) 46vw, 718px" />
          : <div className="agency-wordmark"><Image src="/images/getalike-logo.webp" alt="GETALIKE logo" width={1100} height={330} unoptimized /></div>}
      </div>
      <div className="portfolio-project-copy">
        <p className="project-role">{project.role}</p>
        <h3>{project.name}</h3>
        <p>{project.description}</p>
        <span className="project-action">{project.action}</span>
        {project.external && <span className="external-note">getalike.agency · Opens in a new tab</span>}
      </div>
    </Link>)}
  </div>;
}
