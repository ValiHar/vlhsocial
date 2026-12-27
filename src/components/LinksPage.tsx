import { contactLinks } from '../contacts';
import projects from '../projects.json';
import CopyButton from './CopyButton';
import { Icon } from './Icons';
import Publications from './Publications';
import { siteUrl } from '../site';

export default function LinksPage() {
  return (
    <div className="page-shell links-page">
      <div className="links-heading">
        <a className="avatar" href={siteUrl('/')} aria-label="Valentin Hartig’s portfolio"><img src={siteUrl('/photos/valentin.png')} alt="" /></a>
        <div>
          <h1 className="display-title">Valentin Hartig</h1>
          <p className="body-copy">Consultant and software engineer</p>
        </div>
      </div>
      <h2 className="eyebrow">Connect</h2>
      {contactLinks.map(({ label, icon, href, detail }) => (
        <a className="link-row" key={label} href={href}>
          <Icon name={icon} />
          <span>{label}<small>{detail}</small></span>
          <Icon name="arrow" className="-rotate-45" />
        </a>
      ))}
      <div className="flex justify-end mt-4">
        <CopyButton label="Copy page link" value={location.href} />
      </div>
      {['professional', 'fun'].map(category => (
        <section key={category}>
          <h2 className="eyebrow">{category === 'professional' ? 'Professional projects' : 'For fun'}</h2>
          {projects.filter(project => project.category === category).map(project => (
            <a className={project.featured ? 'link-row featured' : 'link-row'} key={project.slug} href={siteUrl(`/projects/${project.slug}/`)}>
              <img src={siteUrl(project.image)} alt="" />
              <span>{project.title}<small>{project.field}{project.year && ` · ${project.year}`}</small></span>
              <Icon name="arrow" />
            </a>
          ))}
        </section>
      ))}
      <Publications />
    </div>
  );
}
