import { useEffect, useState } from 'react';

/** The current time, or null until the page runs: built pages cannot know the time. */
export default function useNow() {
  const [now, setNow] = useState(null);
  useEffect(() => {
    setNow(Date.now());
    const timer = setInterval(() => setNow(Date.now()), 15000);
    return () => clearInterval(timer);
  }, []);
  return now;
}
