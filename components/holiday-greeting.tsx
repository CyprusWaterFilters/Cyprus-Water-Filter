'use client';

import { useSyncExternalStore } from 'react';
import { useLanguage } from '@/components/language-provider';
import { holidayGreetingEnd, holidayGreetingVisible } from '@/lib/holiday-greeting';

// A server-cached homepage cannot keep the greeting visible after the cutoff.
// The mounted browser updates on time and again when a suspended tab wakes.
function subscribe(notify: () => void) {
  const delay = Math.max(0, holidayGreetingEnd - Date.now());
  const timeout = window.setTimeout(notify, delay + 50);
  window.addEventListener('focus', notify);
  document.addEventListener('visibilitychange', notify);
  return () => {
    window.clearTimeout(timeout);
    window.removeEventListener('focus', notify);
    document.removeEventListener('visibilitychange', notify);
  };
}

const serverSnapshot = () => false;

export function HolidayGreeting() {
  const visible = useSyncExternalStore(subscribe, holidayGreetingVisible, serverSnapshot);
  const { language } = useLanguage();
  if (!visible) return null;
  return (
    <aside className="home-holiday-greeting">
      <img src="/images/seasonal/christmas-2026.webp" width={1122} height={1402} alt={language === 'el' ? 'Καλά Χριστούγεννα και ευτυχισμένο το 2027 από τη Water Filter Systems. Τηλ. 96911787.' : 'Merry Christmas and Happy New Year 2027 from Water Filter Systems. Tel. 96911787.'} decoding="async" />
    </aside>
  );
}
