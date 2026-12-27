import './globals.css';
import { isProduction, siteDescription, siteName, siteUrl } from '@/lib/site';
import { publicPaths } from '@/lib/publicPaths';
import SiteNavigation from '../components/SiteNavigation';
import { Zen_Maru_Gothic } from 'next/font/google';

const zenMaru = Zen_Maru_Gothic({ subsets: ['latin'], weight: ['400','500','700'], preload: false });

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: siteName,
  description: siteDescription,
  robots: { index: isProduction, follow: isProduction },
  icons: {
    icon: "/favicon4.png",
  },
};

export default function RootLayout({ children }) {
  const analytics = isProduction && process.env.STUDIO_ANALYTICS_ENABLED === 'true'
    ? { origin: siteUrl, website: 'ba00679a-9a86-4b7f-be33-a325c0cd7b73', paths: publicPaths() }
    : null;
  return (
    <html lang="ja">
      <body className={zenMaru.className}>
        <header className="site-header" style={{
          borderBottom:'1px solid var(--line)',
          background:'var(--ivory)', position:'sticky', top:0, zIndex:1000
        }}>
          <SiteNavigation siteName={siteName} analytics={analytics} />
        </header>
        <main style={{ padding:'var(--page-padding-y) var(--page-padding-x)', maxWidth:'var(--page-max-width)', margin:'0 auto' }}>
          {children}
        </main>
        <footer style={{ padding:'var(--page-padding-y) var(--page-padding-x)', borderTop:'1px solid var(--line)', color:'var(--muted)' }}>
          © {new Date().getFullYear()} {siteName}
          <a href="/guide#analytics" style={{ display: 'inline-block', color: 'inherit', marginInlineStart: '1rem', fontSize: '0.875rem' }}>
            アクセス解析について
          </a>
        </footer>
      </body>
    </html>
  );
}
