const shapes = {
  arrow: <path d="M4 12h16m-7-7 7 7-7 7" />,
  pin: <><path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.8"/></>,
  link: <path d="M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.7 1.7M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.7-1.7"/>,
  copy: <><rect x="9" y="9" width="12" height="12" rx="2"/><path d="M15 5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2"/></>,
  check: <path d="m4 12 5 5L20 6"/>,
  file: <path d="M5 2h9l5 5v15H5zM14 2v6h5M9 12h6m-6 4h6"/>,
  linkedin: <><rect x="2" y="2" width="20" height="20" rx="3"/><path d="M7 10v7m0-10v.1m4 10V10m0 3a3 3 0 0 1 6 0v4"/></>,
  github: <path d="M9 21c-4.8 1.5-4.8-2.5-6.8-3M16 22v-3.9a3.4 3.4 0 0 0-.9-2.6C18 15.2 21 14 21 9a5.2 5.2 0 0 0-1.5-3.6A5 5 0 0 0 19.4 2S18.2 1.6 16 3.2a13 13 0 0 0-7 0C6.8 1.6 5.6 2 5.6 2a5 5 0 0 0-.1 3.4A5.2 5.2 0 0 0 4 9c0 5 3 6.2 5.9 6.5a3.4 3.4 0 0 0-.9 2.6V22"/>,
};

export function Icon({ name, className }: { name: keyof typeof shapes; className?: string }) {
  return (
    <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className}>
      {shapes[name]}
    </svg>
  );
}
