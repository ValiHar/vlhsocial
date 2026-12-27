import React, { useEffect, useRef } from 'react';

interface FullPageSectionProps {
  id: string;
  children: React.ReactNode;
  className?: string;
  nextTarget?: string;
  nextLabel?: string;
  innerClassName?: string;
}

const FullPageSection: React.FC<FullPageSectionProps> = ({
  id,
  children,
  className = '',
  nextTarget,
  nextLabel = 'Next',
  innerClassName = '',
}) => {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = ref.current;
    if (!section) return;
    const main = section.closest('main');
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        const visible = entry.intersectionRatio >= 0.01;
        // Only replay entrances when navigating between full desktop panels.
        if (visible || (main && getComputedStyle(main).scrollSnapType !== 'none')) {
          section.classList.toggle('is-entered', visible);
        }
      }
    }, { threshold: 0.01 });
    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={ref}
      id={id}
      className={`fullpage-section snap-start overflow-clip ${className}`}
    >
      <div className={`section-inner frame ${innerClassName}`}>{children}</div>
      {nextTarget && (
        <a
          href={nextTarget}
          className="section-next-trigger absolute bottom-3 left-1/2 -translate-x-1/2 text-xs tracking-widest uppercase text-brand-blush/85 hover:text-brand-blush transition-colors flex flex-col items-center gap-2"
          aria-label={`Go to ${nextTarget.replace('#', '')} section`}
        >
          <span>{nextLabel}</span>
          <span className="block w-px h-6 bg-brand-blush/40 motion-safe:animate-pulse" />
        </a>
      )}
    </section>
  );
};

export default FullPageSection;
