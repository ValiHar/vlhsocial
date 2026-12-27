import { useEffect, useRef } from 'react';
import { Icon } from './Icons';
import Portrait from './Portrait';
import FullPageSection from './FullPageSection';
import { siteUrl } from '../site';

export default function AboutSection() {
  const portraitRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const portrait = portraitRef.current;
    const section = portrait?.closest('section');
    const main = section?.closest('main');
    if (!portrait || !section || !main) return;

    const onScroll = () => {
      const center = section.offsetTop + section.offsetHeight / 2;
      const delta = (main.scrollTop + main.clientHeight / 2 - center) / (main.clientHeight / 2);
      const shift = Math.max(-1, Math.min(1, delta)) * 10;
      portrait.style.setProperty('--portrait-parallax-y', shift.toFixed(2) + 'px');
    };
    onScroll();
    main.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      main.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  return (
    <FullPageSection id="about" className="about-stage" nextTarget="#work" nextLabel="Scroll">
      <div className="about-grid">
        <div className="about-text">
          <div className="hero-tagline eyebrow">
            <Icon name="pin" />
            {['Munich,', 'Germany'].map((word, i) => (
              <span key={word} style={{ animationDelay: `${200 + i * 120}ms` }}>{word}</span>
            ))}
          </div>
          <h1 className="hero-headline display-title">Valentin Hartig</h1>
          <div className="intro-body body-copy">
            <p>I’m a software engineer and consultant at <a className="inline-link" href="https://www.netlight.com/">Netlight</a>.</p>
            <p>For my master’s thesis, I studied <a className="inline-link" href={siteUrl('/projects/routing-in-orbit/')}>how satellites route data</a>. With the <a className="inline-link" href={siteUrl('/projects/skai/')}>World Food Programme</a>, I explored how satellite images could help get food to refugee camps sooner.</p>
            <p>I travel whenever I can, ideally with climbing shoes in my bag.</p>
          </div>
          <div className="intro-actions flex flex-wrap gap-3">
            <a href="#work" className="cta-btn kind-primary">View my work <Icon name="arrow" className="rotate-90" /></a>
            <a href="#contact" className="cta-btn">Get in touch <Icon name="arrow" className="-rotate-45" /></a>
          </div>
        </div>
        <figure ref={portraitRef} className="about-portrait">
          <Portrait />
        </figure>
      </div>
    </FullPageSection>
  );
}
