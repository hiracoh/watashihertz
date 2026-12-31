const { siteUrl } = require('./lib/siteOrigin.json');

/** @type {import('next').NextConfig} */
const nextConfig = {
  async headers() {
    return ['/rss.xml', '/en/rss.xml'].map(source => ({
      source,
      headers: [
        { key: 'Content-Type', value: 'application/rss+xml; charset=utf-8' },
        { key: 'Cache-Control', value: 'public, max-age=0, s-maxage=3600, stale-while-revalidate=60' },
      ],
    }));
  },
  async redirects() {
    // Retain known sharing URLs without keeping old JPEGs in the deployment.
    // Add a previous filename and its source key here when replacing a published image.
    const previousImages = { '6b808886ff4221b6fa3b.jpg': 'studio' };
    const { files } = require('./.generated/og.json');
    // Only production builds should move traffic from the two public aliases.
    const aliases = process.env.VERCEL_ENV === 'production'
      ? [`www.${new URL(siteUrl).hostname}`, 'watashihertz.vercel.app']
      : [];
    return [
      ...aliases.map(host => ({
        source: '/:path*',
        has: [{ type: 'host', value: host.replaceAll('.', '\\.')}],
        destination: `${siteUrl}/:path*`,
        permanent: true,
      })),
      ...Object.entries(previousImages)
        .filter(([old, key]) => files[key] && files[key] !== old)
        .map(([old, key]) => ({
          source: `/og/${old}`,
          destination: `/og/${files[key]}`,
          permanent: false,
        })),
      { source: '/content/results', destination: '/content', permanent: false },
    ];
  },
  async rewrites() {
    return {
      // Keep plain /content prerendered and retain the existing query URLs.
      beforeFiles: [
        { type: 'query', key: 'q' },
        { type: 'query', key: 'tag' },
        { type: 'query', key: 'hl', value: 'en' },
        { type: 'query', key: 'tab', value: '(?!articles$).+' },
      ].map(condition => ({
        source: '/content',
        destination: '/content/results',
        has: [condition],
      })),
    };
  },
  images: {
    // Preserve the refresh interval for images updated at an existing URL.
    minimumCacheTTL: 60,
    remotePatterns: [
      // note の画像CDN（主にこの2つ）
      { protocol: 'https', hostname: 'assets.st-note.com' },
      { protocol: 'https', hostname: 'd2l930y2yx77uc.cloudfront.net' },

      // 念のため（OGPなどで使われる可能性があるホスト）
      { protocol: 'https', hostname: 'note.com' },
      { protocol: 'https', hostname: 'ogp-cdn.note.jp' }
    ],
  },
};

module.exports = nextConfig;
