import ReuseScope from '@/components/ReuseScope';
import MenuLink from '@/components/MenuLink';
import { pageMetadata, pages, siteName } from '@/lib/site';

export const metadata = pageMetadata(pages.support);

const linkStyle = { color: 'var(--ink)', textUnderlineOffset: '0.2em' };

export default function Plans() {
  return (
    <section>
      <a style={linkStyle} href={pages.english.path} lang="en" hrefLang="en">English Home</a>
      <h1 style={{ fontSize: '1.5rem', marginTop: '0.5rem' }}>{pages.support.title}</h1>
      <p>{siteName}では、すべてのカードを無料でご覧いただけます。</p>

      <div className="card">
        <h2 style={{ fontSize: '1.2rem', marginTop: 0 }}>作品を楽しむ</h2>
        <ul style={{ paddingLeft: '1.4rem', lineHeight: 1.9, marginBottom: 0 }}>
          <li><MenuLink style={linkStyle} href="/cards">カード一覧</MenuLink>から、気になる言葉やタグで作品を探せます。</li>
          <li><MenuLink style={linkStyle} href="/gacha">今日の一枚</MenuLink>は、ログイン不要で一日一枚引けます。</li>
          <li><MenuLink style={linkStyle} href="/encyclopedias">図鑑・雑誌</MenuLink>では、一つのテーマを本の形でじっくり読めます。</li>
          <li><MenuLink style={linkStyle} href="/content">記事一覧</MenuLink>から、noteの記事に移動できます。</li>
        </ul>
      </div>
      <ReuseScope />
    </section>
  );
}
