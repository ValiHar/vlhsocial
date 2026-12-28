import React, { useEffect, useRef } from 'react';
import { animate, stagger } from 'animejs';

const Logo: React.FC = () => {
  const ref = useRef<HTMLSpanElement>(null);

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
    <span ref={ref} className="wordmark" role="img" aria-label="vlh.social">
      <span className="brand-mark" aria-hidden="true" />
      <span className="brand-text">
        {'vlh.social'.split('').map((ch, i) => <span key={i} className="vlh-letter inline-block">{ch}</span>)}
      </span>
    </span>
  );
};

export default Logo;
