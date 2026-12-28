import React, { useEffect, useRef } from 'react';

interface FullPageSectionProps {
  id: string;
  children: React.ReactNode;
  className?: string;
  innerClassName?: string;
}

const FullPageSection: React.FC<FullPageSectionProps> = ({
  id,
  children,
  className = '',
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
    </section>
  );
};

export default FullPageSection;
