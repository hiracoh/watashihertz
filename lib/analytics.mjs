const sources = new Set([
  'instagram', 'threads', 'note', 'x', 'facebook', 'youtube', 'line', 'bluesky',
  'sessionlab', 'webcurios', 'densediscovery', 'pinterest',
  'google', 'bing', 'newsletter', 'website', 'print', 'qr',
]);
const media = new Set(['social', 'referral', 'organic', 'email', 'print', 'qr']);
const codes = [
  ['utm_campaign', /^(?:series|campaign)-[0-9]{1,5}$/],
  ['utm_content', /^(?:post|link)-[0-9]{1,6}$/],
];

export function pageview({ production, origin, website, href, referrer, routes }) {
  if (!production || !website) return;
  const current = new URL(href);
  if (current.origin !== origin || !routes.has(current.pathname)) return;
  // The search form and tag links trigger full document loads on the same page.
  if (current.pathname === '/content' && ['q', 'tag', 'tab'].some(key => current.searchParams.has(key))) return;
  const query = new URLSearchParams();
  const source = current.searchParams.get('utm_source')?.toLowerCase();
  if (sources.has(source)) {
    query.set('utm_source', source);
    const medium = current.searchParams.get('utm_medium')?.toLowerCase();
    if (media.has(medium)) query.set('utm_medium', medium);
    for (const [key, pattern] of codes) {
      const value = current.searchParams.get(key);
      if (value && pattern.test(value)) query.set(key, value);
    }
  }
  const url = new URL(current.pathname, origin);
  url.search = query.toString();
  let from = '';
  if (referrer) {
    let previous;
    try { previous = new URL(referrer); } catch { return; }
    if (previous.origin === origin) {
      if (routes.has(previous.pathname)) from = previous.pathname;
    } else if (
      ['http:', 'https:'].includes(previous.protocol) &&
      previous.hostname.includes('.') && !previous.hostname.endsWith('.local') &&
      !/^[0-9.]+$/.test(previous.hostname)
    ) {
      from = previous.origin;
    }
  }
  return { website, hostname: url.hostname, url: url.href, referrer: from };
}
