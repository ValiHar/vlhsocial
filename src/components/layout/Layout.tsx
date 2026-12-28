import { useEffect, useRef, useState, type ReactNode } from 'react';
import Header from './Header';
import BackgroundManager from '../BackgroundManager';
import { siteUrl } from '../../site';

interface LayoutProps {
  children: ReactNode;
  page?: 'work' | 'links' | 'cv' | 'missing';
  projectSlug?: string;
}

export default function Layout({ children, page, projectSlug }: LayoutProps) {
  const mainRef = useRef<HTMLElement>(null);
  const [active, setActive] = useState<string>(page ?? 'about');

  useEffect(() => {
    const main = mainRef.current;
    if (!main) return;

    // Fragment targets are only available after React has mounted the page.
    const target = document.getElementById(location.hash.slice(1));
    if (target) {
      const align = () => target.scrollIntoView({ behavior: 'instant' });
      align();
      // Text can wrap differently once the web fonts arrive. Respect any scroll since then.
      const initialTop = main.scrollTop + window.scrollY;
      document.fonts.ready.then(() => {
        if (main.scrollTop + window.scrollY === initialTop && location.hash === '#' + target.id) align();
      });
    }
    if (page) return;

    // On touch screens the document scrolls. On desktop only main scrolls.
    const sections = Array.from(main.querySelectorAll<HTMLElement>('.fullpage-section'));
    const update = () => {
      const top = main.offsetTop;
      const midpoint = top + Math.min(main.clientHeight, window.innerHeight - top) / 2;
      const atEnd = window.scrollY > 0 && window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 1;
      const current = atEnd
        ? sections[sections.length - 1]
        : sections.find(section => section.getBoundingClientRect().bottom > midpoint);
      if (current) setActive(current.id);
    };
    const observer = new ResizeObserver(update);
    observer.observe(main);
    sections.forEach(section => observer.observe(section));
    main.addEventListener('scroll', update, { passive: true });
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    update();
    return () => {
      observer.disconnect();
      main.removeEventListener('scroll', update);
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, [page]);

  return (
    <div className="site h-dvh flex flex-col text-brand-mist font-sans relative isolate">
      <BackgroundManager active={active === 'missing' || active === 'cv' ? 'links' : active} />
      <Header active={active} projectSlug={projectSlug} />
      <main
        ref={mainRef}
        className={`relative min-h-0 flex-1 w-full overflow-y-auto motion-safe:scroll-smooth ${page ? '' : 'section-scroll'}`}
        aria-label="Content area"
      >
        {children}
        <footer className="legal-links" lang="de">
          <a href={siteUrl('/impressum/')}>Impressum</a>
          <a href={siteUrl('/datenschutz/')}>Datenschutz <span lang="en">/ Privacy</span></a>
        </footer>
      </main>
    </div>
  );
}
