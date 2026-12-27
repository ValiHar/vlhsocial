import { siteUrl } from '../site';

export default function Portrait() {
  return (
    <svg className="portrait" viewBox="0 0 560 510" role="img" aria-label="Portrait of Valentin Hartig">
      <defs>
        <linearGradient id="portrait-light" x2="0.8" y2="1">
          <stop stopColor="#f7d1ba" />
          <stop offset="1" stopColor="#a97162" />
        </linearGradient>
        <clipPath id="portrait-crop">
          <circle cx="280" cy="275" r="205" />
          <rect x="144" width="270" height="250" />
        </clipPath>
        <clipPath id="disc"><circle cx="280" cy="275" r="205" /></clipPath>
        <path id="orbit" d="M14 0a266 78 0 0 0 532 0" />
        <path id="spark" d="M0-22Q2-2 19 0Q2 2 0 22Q-2 2-19 0Q-2-2 0-22Z" />
      </defs>
      <g transform="rotate(-21 280 275) translate(0 275)" fill="none" stroke="currentColor" strokeWidth="1.6">
        <use href="#orbit" transform="scale(1 -1)" />
      </g>
      <circle cx="280" cy="275" r="205" fill="url(#portrait-light)" />
      <image href={siteUrl('/photos/valentin.png')} x="-14" y="-75" width="592" height="889"
        clipPath="url(#portrait-crop)" style={{ filter: 'saturate(.75)' }} />
      <g fill="none" strokeWidth="1.6">
        <use href="#orbit" transform="rotate(-21 280 275) translate(0 275)" stroke="currentColor" />
        <g clipPath="url(#disc)">
          <use href="#orbit" transform="rotate(-21 280 275) translate(0 275)" stroke="white" />
        </g>
      </g>
      <g transform="rotate(-21 280 275) translate(0 275)">
        <circle className="satellite" r="8" fill="var(--color-brand-blush)" />
      </g>
      <use href="#spark" transform="translate(103 107) scale(1.25)" fill="var(--color-brand-blush)" />
      <use href="#spark" transform="translate(134 79) scale(.5)" fill="var(--color-brand-blush)" />
      <use href="#spark" transform="translate(485 415)" fill="currentColor" />
      <g fill="var(--color-brand-blush)">
        <text transform="translate(416 49) rotate(9)" fontFamily="Caveat" fontSize="33">Hi, I’m Vali!</text>
        <path d="M460 72q-8 43-65 27m14-9-16 9 10 16" stroke="currentColor" color="var(--color-brand-blush)" fill="none" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round"/>
      </g>
    </svg>
  );
}
