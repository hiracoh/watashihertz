import { workEmail, workInquiry } from '@/lib/workContact';
import MenuLink from '@/components/MenuLink';
import { pageMetadata, pages, siteName } from '@/lib/site';

export const metadata = pageMetadata(pages.support);

const linkStyle = { color: 'var(--ink)', textUnderlineOffset: '0.2em' };

export default function Plans() {
  return (
    <section>
      <a style={linkStyle} href={pages.english.path} lang="en" hrefLang="en">English</a>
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
      <section style={{ lineHeight: 1.9, marginTop: '2rem' }}>
        <h2 style={{ fontSize: '1.2rem' }}>作品の利用・連携について</h2>
        <p>スタジオジンルイでは、人間や人生の仕組みを探求し、絵や言葉を通した表現をしています。</p>
        <p>作品をご覧いただくことや、作品ページのリンクを紹介していただくことは無料です。</p>
        <p>教育・研修・出版・メディアでの作品利用、商用利用、翻訳や提携については、メールでご相談ください。利用条件は用途によって異なります。</p>
        <ul style={{ paddingLeft: '1.4rem' }}>
          <li>教材・授業・研修資料での利用</li>
          <li>書籍・記事・映像・Webメディアへの掲載</li>
          <li>翻訳・海外での紹介・その他の企画</li>
        </ul>
        <a className="button-outline" href={workInquiry('スタジオジンルイ｜作品利用・商用利用・出版・提携のご相談')}>
          メールで相談する
        </a>
        <p>{workEmail}</p>
        <p>ご相談の内容によっては、お返事やご依頼への対応が難しい場合があります。</p>
        <p>ご相談の際は、作品名またはURL、利用目的、媒体・公開範囲、希望時期、想定予算（未定可）を、わかる範囲でお知らせください。氏名・所属・連絡先は返信に必要な範囲で結構です。</p>
        <p>ご相談だけで利用許諾や契約が成立することはありません。</p>
      </section>
    </section>
  );
}
