import React, { useEffect, useRef } from 'react';
import { animate, stagger } from 'animejs';
import { siteUrl } from '../site';

const Logo: React.FC = () => {
  const ref = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const animation = animate(el.querySelectorAll('.vlh-letter'), {
      translateY: ['0.4em', '0em'],
      opacity: [0, 1],
      ease: 'outExpo',
      duration: 600,
      delay: stagger(60),
    });
    return () => { animation.revert(); };
  }, []);

  return (
    <a
      ref={ref}
      href={siteUrl('/#about')}
      aria-label="vlh.social — Home"
      className="wordmark"
    >
      <span className="brand-mark" aria-hidden="true" />
      <span className="brand-text">
        {'vlh.social'.split('').map((ch, i) => <span key={i} className="vlh-letter inline-block">{ch}</span>)}
      </span>
    </a>
  );
};

export default Logo;
