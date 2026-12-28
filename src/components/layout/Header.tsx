import Logo from '../Logo';
import { Icon } from '../Icons';
import { cvHref } from '../../contacts';
import { currentPath, siteUrl } from '../../site';

const chapters = ['about', 'work', 'contact'];

export default function Header({ active, projectSlug }: { active: string; projectSlug?: string }) {
  const index = chapters.indexOf(active);
  const home = currentPath ? siteUrl('/') : '';
  const chapterHref = (id: string) =>
    id === 'work' && projectSlug ? siteUrl(`/?project=${projectSlug}#work`) : `${home}#${id}`;
  return (
    <header className="site-header frame">
      <Logo />
      <nav className="chapter-nav" aria-label="Main">
        <span className="nav-indicator" aria-hidden="true"
          style={{ transform: `translateX(${Math.max(index, 0) * 100}%)`, opacity: index < 0 ? 0 : 1 }} />
        {chapters.map(id => (
          <a key={id} href={chapterHref(id)} aria-current={active === id ? 'location' : undefined}>{id}</a>
        ))}
      </nav>
      <div className="header-links">
        <a className="links-button" href={cvHref} aria-current={active === 'cv' ? 'page' : undefined}>
          <Icon name="file" /> CV
        </a>
        <a className="links-button" href={siteUrl('/links/')} aria-current={active === 'links' ? 'page' : undefined}>
          <Icon name="link" /> Links
        </a>
      </div>
    </header>
  );
}
