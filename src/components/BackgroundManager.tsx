const themes = {
  about: 'radial-gradient(ellipse at 76% 45%, #32595177, transparent 50%), linear-gradient(125deg, #101b1d, #1d3633)',
  work: 'linear-gradient(170deg, #2a1c19, #4d2f27)',
  contact: 'linear-gradient(200deg, #141818, #2d3735)',
  links: 'linear-gradient(150deg, #0f0f17, #1b2a29)',
};

export default function BackgroundManager({ active }: { active: string }) {
  return (
    <div className="backdrop pointer-events-none" aria-hidden="true">
      {Object.entries(themes).map(([id, background]) => (
        <div key={id} className="theme-layer absolute inset-0 transition-opacity duration-700 ease-linear"
          style={{ background, opacity: active === id ? 1 : 0 }} />
      ))}
      <div className="star-field" />
    </div>
  );
}
