import React, { useRef, useState } from 'react';
import FullPageSection from './FullPageSection';
import { useSwipe } from './useSwipe';
import caseStudies from '../projects.json';
import { Icon } from './Icons';
import { siteUrl } from '../site';

// Consulting work is summarized here. Only public case studies have detail pages.
const consulting = [
  {
    slug: 'broadcast-design-system',
    title: 'One design system for nine broadcasters',
    shortTitle: 'Public media',
    field: 'Design systems',
    year: '2025–26',
    image: '/broadcast.svg',
    summary: 'As technical project manager, I led work on an integrated, end-to-end design system for hundreds of apps across all device types.',
    technologies: ['Figma', 'Design tokens', 'Stencil', 'Web Components', 'React', 'Next.js', 'Tailwind CSS'],
    url: '#contact',
  },
  {
    slug: 'developer-platform',
    title: 'An internal platform for 250+ projects',
    shortTitle: 'Dev platform',
    field: 'Platform engineering',
    year: '2024–26',
    image: '/platform.svg',
    summary: 'I designed the platform and owned its roadmap. Teams could start with a Backstage template and deploy to Kubernetes.',
    technologies: ['Backstage', 'GitLab CI/CD', 'Kubernetes', 'Argo CD', 'Terraform', 'Helm'],
    url: '#contact',
  },
  {
    slug: 'broadcast-audio',
    title: 'Radio broadcasting in the cloud',
    shortTitle: 'Radio',
    field: 'Broadcast technology',
    image: '/audio.svg',
    summary: 'I worked on a cloud-based software platform for radio stations.',
    technologies: ['Cloud computing', 'Radio broadcasting'],
    url: '#contact',
  },
];

const studies = caseStudies.map(project => ({ ...project, url: siteUrl(`/projects/${project.slug}/`) }));
const professional = studies.filter(project => project.category === 'professional');
const groups = [
  {
    name: 'Professional',
    projects: [
      ...professional.filter(project => project.featured),
      ...consulting,
      ...professional.filter(project => !project.featured),
    ],
  },
  {
    name: 'For fun',
    projects: studies.filter(project => project.category === 'fun'),
  },
];

const selectedSlug = new URLSearchParams(location.search).get('project');
const initialGroup = groups.find(group => group.projects.some(p => p.slug === selectedSlug)) ?? groups[0];

const WorkSection: React.FC = () => {
  const [group, setGroup] = useState(initialGroup);
  const { projects } = group;
  const soloProject = projects.length === 1 && 'href' in projects[0] ? projects[0] : null;
  const [active, setActive] = useState(Math.max(0, projects.findIndex(p => p.slug === selectedSlug)));
  const carouselRef = useRef<HTMLDivElement>(null);

  const selectProject = (index: number, nextGroup = group) => {
    setGroup(nextGroup);
    setActive(index);
    // Keep the selection when sharing the page, refreshing, or going Back.
    const url = new URL(location.href);
    url.searchParams.set('project', nextGroup.projects[index].slug);
    url.hash = 'work';
    history.replaceState(history.state, '', url);
  };
  const move = (step: number) => selectProject((active + step + projects.length) % projects.length);
  const swipe = useSwipe(move);

  const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.altKey || event.ctrlKey || event.metaKey || projects.length < 2) return;
    if ((event.target as HTMLElement).closest('.project-groups')) return;
    if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return;
    event.preventDefault();
    move(event.key === 'ArrowRight' ? 1 : -1);
    // Keep Enter usable after the old card becomes inert.
    requestAnimationFrame(() => {
      carouselRef.current?.querySelector<HTMLAnchorElement>('.project-slide:not([inert]) a')
        ?.focus({ preventScroll: true });
    });
  };

  return (
    <FullPageSection id="work" className="work-stage" nextTarget="#contact">
      <div className="work-inner" ref={carouselRef} onKeyDown={handleKeyDown}>
        <div className="work-heading">
          <h2 className="display-title">Selected work</h2>
          <div className="project-groups" role="group" aria-label="Project category">
            {groups.map(item => (
              <button key={item.name} aria-pressed={group === item}
                onClick={() => {
                  if (group !== item) selectProject(0, item);
                }}>
                {item.name}
              </button>
            ))}
          </div>
          {projects.length > 1 && (
            <div className="project-controls flex items-center gap-2">
              <span className="project-count" aria-live="polite">
                {String(active + 1).padStart(2, '0')} <span>/ {String(projects.length).padStart(2, '0')}</span>
              </span>
              <button className="circle" aria-label="Previous project"
                onClick={() => move(-1)}>
                <Icon name="arrow" className="rotate-180" />
              </button>
              <button className="circle" aria-label="Next project"
                onClick={() => move(1)}>
                <Icon name="arrow" />
              </button>
            </div>
          )}
        </div>
        <div
          role="region"
          aria-roledescription={projects.length > 1 ? 'carousel' : undefined}
          aria-label={group.name}
        >
          <div key={group.name} {...(projects.length > 1 ? swipe : {})} className="overflow-clip rounded-2xl p-2 -mx-2">
            <div style={{ transform: `translateX(-${active * 100}%)` }}
              className="flex transition-transform duration-500 ease-out" aria-live="polite">
              {projects.map((p, i) => (
                <div key={p.slug} inert={active !== i} className="project-slide shrink-0 basis-full px-2"
                  role="group" aria-roledescription="slide" aria-label={`${i + 1} of ${projects.length}`}>
                  <a href={p.url} className={`project-card side-${i % 2 ? 'right' : 'left'}`}
                    onClick={event => {
                      if (p.url !== '#contact' && !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey) {
                        selectProject(i);
                      }
                    }}
                  >
                    <div className="card-inner">
                      <div>
                        <span className="eyebrow">
                          {'featured' in p && p.featured && <span className="featured-star" aria-label="Featured">✦</span>}
                          {p.field}{'year' in p && p.year && ` · ${p.year}`}
                        </span>
                        <h3>{p.title}</h3>
                        <p className="body-copy">{p.summary}</p>
                        <span className="text-link">{p.url === '#contact' ? 'Get in touch' : 'View project'} <Icon name="arrow" /></span>
                      </div>
                      <img src={siteUrl(p.image)} alt="" />
                    </div>
                  </a>
                </div>
              ))}
            </div>
          </div>
          {projects.length > 1 && (
            <div className="project-tabs" role="group" aria-label="Choose a project">
              {projects.map((p, i) => (
                <button key={p.slug} onClick={() => selectProject(i)} aria-pressed={active === i}
                  aria-label={p.title} title={p.title}>
                  <img src={siteUrl(p.image)} alt="" />
                  <span>{p.shortTitle}</span>
                </button>
              ))}
            </div>
          )}
          {soloProject && (
            <div className="project-actions">
              <a className="text-link" href={soloProject.href}>{soloProject.link} <Icon name="arrow" className="-rotate-45" /></a>
              {soloProject.source && <a className="text-link" href={soloProject.source}><Icon name="github" /> View source</a>}
            </div>
          )}
        </div>
        <ul className="work-skills flex flex-wrap justify-center gap-2 mt-7" aria-label="Technologies and methods">
          {projects[active].technologies.map((skill, i) => (
            <li key={skill} className="skill-chip" style={{ animationDelay: `${120 + i * 100}ms` }}>
              {skill}
            </li>
          ))}
        </ul>
      </div>
    </FullPageSection>
  );
};

export default WorkSection;
