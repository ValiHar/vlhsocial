import { useState } from 'react';
import projects from '../projects.json';
import SkaiPreview from './SkaiPreview';
import CopyButton from './CopyButton';
import { Icon } from './Icons';
import { siteUrl } from '../site';

type Project = typeof projects[number];

function OrbitPreview({ project }: { project: Project }) {
  const [trip, setTrip] = useState(0);

  return (
    <button className="orbit-preview" onClick={() => setTrip(trip + 1)} aria-label="Animate a signal traveling via three satellites">
      <img src={siteUrl(project.image)} alt={project.alt} />
      {trip > 0 && (
        <svg key={trip} className="signal" viewBox="0 0 640 460" aria-hidden="true">
          <path d="M304 236 122 171 376 94 555 325Z" pathLength="1" />
        </svg>
      )}
      <span>{trip ? 'Replay signal' : 'Send a signal'} <Icon name="arrow" /></span>
    </button>
  );
}

export default function ProjectPage({ project }: { project: Project }) {
  const next = projects[(projects.indexOf(project) + 1) % projects.length];

  return (
    <article className="page-shell project-page">
      <div className="flex justify-between gap-3 flex-wrap items-center">
        <a className="text-link" href={siteUrl(`/?project=${project.slug}#work`)}>
          <Icon name="arrow" className="rotate-180" /> All work
        </a>
        <CopyButton value={location.href} label="Copy link" />
      </div>
      <div className="project-lead">
        <div>
          <span className="eyebrow">{project.field}{project.year && ` · ${project.year}`}</span>
          <h1 className="display-title">{project.title}</h1>
          <p className="body-copy">{project.summary}</p>
          <a className="cta-btn kind-primary" href={project.href}>{project.link} <Icon name="arrow" className="-rotate-45" /></a>
        </div>
        {project.slug === 'skai' ? (
          <SkaiPreview image={siteUrl(project.image)} alt={project.alt} />
        ) : project.slug === 'routing-in-orbit' ? (
          <OrbitPreview project={project} />
        ) : project.views ? (
          <figure className="model-preview">
            <a href={project.href} aria-label={project.link}>
              <img src={siteUrl(project.image)} alt={project.alt} />
            </a>
            {project.credit && (
              <figcaption className="mt-3 text-sm text-brand-blush">
                <a className="underline underline-offset-2" href={project.credit.href}>{project.credit.text}</a>
              </figcaption>
            )}
          </figure>
        ) : (
          <img src={siteUrl(project.image)} alt={project.alt} />
        )}
      </div>
      <div className="project-story">
        <aside>
          <h2 className="eyebrow">My role</h2>
          <p>{project.role}</p>
          <p>{project.organization}</p>
          <h2 className="eyebrow mt-6">Technologies and methods</h2>
          <ul className="flex flex-wrap gap-2 mt-3">
            {project.technologies.map(item => <li className="skill-chip" key={item}>{item}</li>)}
          </ul>
          {project.source && (
            <a className="text-link mt-3" href={project.source}><Icon name="github" /> View source</a>
          )}
        </aside>
        <div>
          {project.sections.map(section => (
            <section key={section.heading}>
              <h2>{section.heading}</h2>
              <p className="body-copy">{section.text}</p>
              {'photo' in section && section.photo && (
                <figure className="mt-6">
                  <img className="rounded-2xl w-full aspect-[4/3]" src={siteUrl(section.photo.src)} alt={section.photo.alt} loading="lazy" />
                  <figcaption className="mt-3 text-brand-blush">{section.photo.caption}</figcaption>
                </figure>
              )}
            </section>
          ))}
          {project.views && (
            <div className="model-views">
              {project.views.map(view => (
                <a className="text-link" key={view.hash} href={`${project.href}#${view.hash}`}>
                  {view.label} <Icon name="arrow" className="-rotate-45" />
                </a>
              ))}
            </div>
          )}
          <a className="next-project" href={siteUrl(`/projects/${next.slug}/`)}>
            <span><span className="eyebrow">Next project</span>{next.title}</span><Icon name="arrow" />
          </a>
        </div>
      </div>
    </article>
  );
}
