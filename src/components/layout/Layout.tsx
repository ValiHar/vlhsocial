import { useEffect, useRef, useState, type ReactNode } from 'react';
import Header from './Header';
import Footer from './Footer';
import BackgroundManager from '../BackgroundManager';

interface LayoutProps {
  children: ReactNode;
  page?: 'work' | 'links' | 'cv' | 'missing';
}

export default function Layout({ children, page }: LayoutProps) {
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
      const initialTop = main.scrollTop;
      document.fonts.ready.then(() => {
        if (main.scrollTop === initialTop && location.hash === '#' + target.id) align();
      });
    }
    if (page) return;

    // Track the midpoint even on phones where a section can exceed the viewport.
    const sections = Array.from(main.querySelectorAll('section'));
    const update = () => {
      const midpoint = main.scrollTop + main.clientHeight / 2;
      const current = sections.find(section => section.offsetTop + section.offsetHeight > midpoint);
      if (current) setActive(current.id);
    };
    const observer = new ResizeObserver(update);
    observer.observe(main);
    sections.forEach(section => observer.observe(section));
    main.addEventListener('scroll', update, { passive: true });
    update();
    return () => {
      observer.disconnect();
      main.removeEventListener('scroll', update);
    };
  }, [page]);

  return (
    <div className="site h-dvh flex flex-col text-brand-mist font-sans relative isolate">
      <BackgroundManager active={active === 'missing' || active === 'cv' ? 'links' : active} />
      <Header active={active} />
      <main
        ref={mainRef}
        className={`relative min-h-0 flex-1 w-full overflow-y-auto motion-safe:scroll-smooth ${page ? '' : 'section-scroll'}`}
        aria-label="Content area"
      >
        {children}
      </main>
      <Footer />
    </div>
  );
}
