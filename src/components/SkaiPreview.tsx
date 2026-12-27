import { useState } from 'react';

export default function SkaiPreview({ image, alt }: { image: string; alt: string }) {
  const [split, setSplit] = useState(50);

  return (
    <figure>
      <div className="skai-comparison">
        <img src={`${image}#before`} alt={alt} />
        <div className="skai-after" style={{ clipPath: `inset(0 0 0 ${split}%)` }}>
          <img src={`${image}#after`} alt="" />
          <span>After</span>
        </div>
        <div className="skai-before" style={{ clipPath: `inset(0 ${100 - split}% 0 0)` }}>
          <span>Before</span>
        </div>
        <div className="skai-divider" aria-hidden="true" style={{ left: `${split}%` }}>
          <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="m12 11-5 5 5 5m8-10 5 5-5 5" />
          </svg>
        </div>
        <input type="range" min="0" max="100" value={split}
          aria-label="Compare the neighborhood before and after the flood"
          aria-valuetext={`${split}% before, ${100 - split}% after`}
          onChange={event => setSplit(event.target.valueAsNumber)} />
      </div>
      <figcaption className="mt-3 text-sm text-brand-blush">
        Flood illustration · Drag or use the arrow keys to compare.
      </figcaption>
    </figure>
  );
}
