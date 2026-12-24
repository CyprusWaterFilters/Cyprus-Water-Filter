'use client';

import { useEffect, useState } from 'react';

// Midnight at the start of 9 January in Cyprus.
const expiresAt = Date.parse('2027-01-09T00:00:00+02:00');

export function HolidayPoster() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    let timer: number | undefined;

    function updateVisibility() {
      window.clearTimeout(timer);
      const remaining = expiresAt - Date.now();
      setVisible(remaining > 0);
      if (remaining > 0) {
        timer = window.setTimeout(updateVisibility, Math.min(remaining, 2_147_483_647));
      }
    }

    updateVisibility();
    document.addEventListener('visibilitychange', updateVisibility);
    return () => {
      window.clearTimeout(timer);
      document.removeEventListener('visibilitychange', updateVisibility);
    };
  }, []);

  if (!visible) return null;

  return (
    <img
      className="water-hero-holiday"
      src="/images/holiday-water-2027.webp"
      alt="Merry Christmas & Happy New Year 2027 · Water Filter Systems · 96911787"
      width={720}
      height={900}
    />
  );
}
