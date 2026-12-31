import { useEffect, useState } from 'react';

function readClock() {
  return new Date().toLocaleTimeString('en-IN', {
    timeZone: 'Asia/Kolkata',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  });
}

/** Local time in Tiruppur (IST), refreshed every 20 seconds. */
export function useIstTime() {
  const [time, setTime] = useState(readClock);
  useEffect(() => {
    const id = window.setInterval(() => setTime(readClock()), 20000);
    return () => window.clearInterval(id);
  }, []);
  return time;
}
