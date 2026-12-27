import { useEffect, useState } from 'react';

import { contactLinks } from '../../contacts';
import { Icon } from '../Icons';

const clock = new Intl.DateTimeFormat('en-GB', {
  timeZone: 'Europe/Berlin',
  hour: '2-digit',
  minute: '2-digit',
});

function MunichTime() {
  const [time, setTime] = useState(() => clock.format(new Date()));
  useEffect(() => {
    const timer = window.setInterval(() => setTime(clock.format(new Date())), 10000);
    return () => window.clearInterval(timer);
  }, []);
  return <time>{time}</time>;
}

export default function Footer() {
  return (
    <footer className="frame site-footer">
      <div className="flex items-center gap-1">
        {contactLinks.map(({ label, href, icon }) => (
          <a key={label} href={href} title={label} aria-label={label}><Icon name={icon} /></a>
        ))}
      </div>
      <span className="flex items-center gap-2">
        <span className="clock-dot" aria-hidden="true" />
        Munich <MunichTime />
      </span>
    </footer>
  );
}
