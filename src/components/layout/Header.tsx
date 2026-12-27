import Logo from '../Logo';
import { Icon } from '../Icons';
import { cvHref } from '../../contacts';
import { currentPath, siteUrl } from '../../site';

const chapters = ['about', 'work', 'contact'];

export default function Header({ active }: { active: string }) {
  const index = chapters.indexOf(active);
  return (
    <header className="site-header frame">
      <Logo />
      <nav className="chapter-nav" aria-label="Main">
        <span className="nav-indicator" aria-hidden="true"
          style={{ transform: `translateX(${Math.max(index, 0) * 100}%)`, opacity: index < 0 ? 0 : 1 }} />
        {chapters.map(id => (
          <a key={id} href={`${currentPath ? siteUrl('/') : ''}#${id}`} aria-current={active === id ? 'location' : undefined}>{id}</a>
        ))}
      </nav>
      <div className="header-links">
        <a className="links-button cv-link" href={cvHref} aria-current={active === 'cv' ? 'page' : undefined}>
          <Icon name="file" /> CV
        </a>
        <a className="links-button" href={siteUrl('/links/')} aria-current={active === 'links' ? 'page' : undefined}>
          <Icon name="link" /> Links
        </a>
      </div>
    </header>
  );
}
