import { useEffect, useRef } from 'react';
import { pageview } from '@/lib/analytics.mjs';

function optedOut() {
  const signals = [navigator.doNotTrack, window.doNotTrack, navigator.msDoNotTrack];
  if (navigator.globalPrivacyControl || signals.some(value => value === '1' || value === 'yes')) return true;
  try {
    return Boolean(localStorage.getItem('umami.disabled'));
  } catch {
    return true;
  }
}

export function usePageViews(pathname, config) {
  const last = useRef(null);
  useEffect(() => {
    if (!config || !pathname || window.location.origin !== config.origin || optedOut()) return;
    const current = window.location.pathname;
    const previous = last.current;
    if (previous === current) return;
    // Remember excluded paths too, so returning to a work counts as a new view.
    last.current = current;
    const payload = pageview({
      production: true,
      routes: new Set(config.paths),
      origin: config.origin,
      website: config.website,
      href: window.location.href,
      referrer: previous ? config.origin + previous : document.referrer,
    });
    if (!payload) return;
    const send = () => {
      if (optedOut()) return;
      fetch('https://gateway.umami.is/api/send', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-umami-website-id': payload.website,
          'x-umami-hostname': payload.hostname,
        },
        credentials: 'omit',
        referrerPolicy: 'no-referrer',
        redirect: 'error',
        keepalive: true,
        body: JSON.stringify({ type: 'event', payload }),
      }).catch(() => {});
    };
    if (window.requestIdleCallback) window.requestIdleCallback(send, { timeout: 1500 });
    else window.setTimeout(send, 0);
  }, [pathname, config]);
}
