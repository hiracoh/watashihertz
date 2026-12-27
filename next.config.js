/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    // Retain known sharing URLs without keeping old JPEGs in the deployment.
    // Add a previous filename and its source key here when replacing a published image.
    const previousImages = { '6b808886ff4221b6fa3b.jpg': 'studio' };
    const { files } = require('./.generated/og.json');
    return [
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
