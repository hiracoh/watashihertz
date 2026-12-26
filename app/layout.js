import './globals.css';
import SiteNavigation from '../components/SiteNavigation';
import { Zen_Maru_Gothic } from 'next/font/google';

const zenMaru = Zen_Maru_Gothic({ subsets: ['latin'], weight: ['400','500','700'], preload: false });

export const metadata = {
  title: 'スタジオジンルイ',
  description: '人間として生きる上での地図',
  icons: {
    icon: "/favicon4.png",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="ja">
      <body className={zenMaru.className}>
        <header className="site-header" style={{
          borderBottom:'1px solid var(--line)',
          background:'var(--ivory)', position:'sticky', top:0, zIndex:1000
        }}>
          <SiteNavigation />
        </header>
        <main style={{ padding:'var(--page-padding-y) var(--page-padding-x)', maxWidth:'var(--page-max-width)', margin:'0 auto' }}>
          {children}
        </main>
        <footer style={{ padding:'var(--page-padding-y) var(--page-padding-x)', borderTop:'1px solid var(--line)', color:'var(--muted)' }}>
          © {new Date().getFullYear()} スタジオジンルイ
        </footer>
      </body>
    </html>
  );
}
