import { useEffect, useState } from 'react';

const clock = new Intl.DateTimeFormat('en-GB', {
  timeZone: 'Europe/Berlin',
  hour: '2-digit',
  minute: '2-digit',
});

export default function MunichTime() {
  const [time, setTime] = useState(() => clock.format(new Date()));
  useEffect(() => {
    const timer = window.setInterval(() => setTime(clock.format(new Date())), 10000);
    return () => window.clearInterval(timer);
  }, []);
  return <time aria-label={`Munich local time ${time}`}>{time}</time>;
}
