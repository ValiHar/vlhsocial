import React from 'react';
import FullPageSection from './FullPageSection';
import { contactLinks } from '../contacts';
import { Icon } from './Icons';
import { siteUrl } from '../site';

const ContactSection: React.FC = () => {
  return (
    <FullPageSection id="contact" className="contact-stage" innerClassName="contact-layout">
      <div className="contact-inner relative z-10 max-w-3xl mx-auto flex flex-col items-center text-center">
        <h2 className="contact-heading display-title">
          Let's Work Together
        </h2>
        <div className="contact-flourish mt-2" aria-hidden="true">
          <svg width="220" height="28" viewBox="0 0 220 28" fill="none" className="underline-svg">
            <path d="M4 20 C 60 32, 160 4, 216 18" stroke="rgba(85,117,113,0.55)" strokeWidth="2" strokeLinecap="round" fill="none" />
          </svg>
        </div>
        <p className="contact-subline body-copy mt-6 max-w-xl text-balance">
          Want to talk about a design system, your developer platform, or a favorite climbing spot? I’d love to hear from you.
        </p>
        <div className="contact-actions mt-10 flex flex-wrap justify-center gap-4">
          {contactLinks.map(({ label, href, icon }, i) => (
            <a
              key={label}
              href={href}
              target={href.startsWith('https://') ? '_blank' : undefined}
              rel="noreferrer"
              className={i === 0 ? 'cta-btn kind-primary' : 'cta-btn'}
              style={{ animationDelay: `${300 + i * 100}ms` }}
            >
              <Icon name={icon} />{label}
            </a>
          ))}
        </div>
      </div>
      <figure className="snapshot desk">
        <img src={siteUrl('/photos/coding.webp')} alt="Valentin working at a desk with headphones on" loading="lazy" />
        <figcaption>At the keyboard</figcaption>
      </figure>
      <figure className="snapshot climb">
        <img src={siteUrl('/photos/climbing.webp')} alt="Climbing a sunlit rock face" loading="lazy" />
        <figcaption>On the wall</figcaption>
      </figure>
    </FullPageSection>
  );
};

export default ContactSection;
