import './globals.css';
import { isProduction, siteDescription, siteName, siteUrl, notices, languagePairs } from '@/lib/site';
import { publicPaths } from '@/lib/publicPaths';
import { works } from '@/lib/englishWorks';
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

export default function StudioLayout({ lang, children }) {
  const english = lang === 'en';
  const name = english ? 'Studio Jinrui' : siteName;
  const counterparts = Object.fromEntries(works
    .filter(work => english || work.card)
    .map(work => english ? [work.path, work.href] : [work.href, work.path]));
  // The partial guide collection has a language switch without an SEO alternate.
  const bookPair = { ja: '/encyclopedias', en: '/en/encyclopedias' };
  for (const pair of [...languagePairs, bookPair]) {
    counterparts[pair[lang]] = english ? pair.ja : pair.en;
  }
  const analytics = isProduction && process.env.STUDIO_ANALYTICS_ENABLED === 'true'
    ? { origin: siteUrl, website: 'ba00679a-9a86-4b7f-be33-a325c0cd7b73', paths: publicPaths() }
    : null;
  return (
    <html lang={lang}>
      <body className={zenMaru.className}>
        <header className="site-header" style={{
          borderBottom:'1px solid var(--line)',
          background:'var(--ivory)', position:'sticky', top:0, zIndex:1000
        }}>
          <SiteNavigation siteName={name} english={english} counterparts={counterparts} analytics={analytics} />
        </header>
        <main style={{ padding:'var(--page-padding-y) var(--page-padding-x)', maxWidth:'var(--page-max-width)', margin:'0 auto' }}>
          {children}
        </main>
        <footer style={{ padding:'var(--page-padding-y) var(--page-padding-x)', borderTop:'1px solid var(--line)', color:'var(--muted)' }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'baseline', gap: '0.5rem 1rem' }}>
            <span>© {new Date().getFullYear()} {name}</span>
            <a href={notices[lang].path} style={{ color: 'inherit', fontSize: '0.875rem', textUnderlineOffset: '0.2em' }}>
              {notices[lang].title}
            </a>
          </div>
        </footer>
      </body>
    </html>
  );
}
