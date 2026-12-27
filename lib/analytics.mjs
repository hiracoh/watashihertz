const sources = new Set(['instagram', 'threads', 'note']);
const origins = new Set([
  'https://www.instagram.com', 'https://l.instagram.com', 'https://instagram.com',
  'https://www.threads.com', 'https://threads.com', 'https://www.threads.net',
  'https://threads.net', 'https://note.com',
]);

export function pageview({ production, origin, website, href, referrer, routes }) {
  if (!production || !website) return;
  const current = new URL(href);
  if (current.origin !== origin || !routes.has(current.pathname)) return;
  // The search form and tag links trigger full document loads on the same page.
  if (current.pathname === '/content' && ['q', 'tag', 'tab'].some(key => current.searchParams.has(key))) return;
  const query = new URLSearchParams();
  const source = current.searchParams.get('utm_source');
  if (sources.has(source)) {
    query.set('utm_source', source);
    if (current.searchParams.get('utm_medium') === 'social') query.set('utm_medium', 'social');
    for (const [key, pattern] of [['utm_campaign', /^series-\d{1,5}$/], ['utm_content', /^post-\d{1,6}$/]]) {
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
    if (origins.has(previous.origin)) from = previous.origin;
    if (previous.origin === origin && routes.has(previous.pathname)) from = previous.pathname;
  }
  return { website, hostname: url.hostname, url: url.href, referrer: from };
}
