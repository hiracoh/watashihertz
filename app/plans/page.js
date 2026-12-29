import ReuseScope from '@/components/ReuseScope';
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
        <h2 style={{ fontSize: '1.2rem' }}>作品を使ってみたい方へ</h2>
        <p>気に入った作品を誰かに紹介したり、授業や研修で使ったり。いろいろな場で作品が人と出会えることを、うれしく思います。</p>

        <h3>無料で使えること</h3>
        <p>対象作品は、次の用途で原則として無料で使えます。事前のご連絡は不要です。</p>
        <ul style={{ paddingLeft: '1.4rem' }}>
          <li>SNS・ブログ・メディアでの紹介や転載</li>
          <li>授業・教材・企業研修・有料講座での素材利用</li>
          <li>作品の翻訳や海外での紹介</li>
        </ul>
        <p>出典には「スタジオジンルイ（studiojinrui.com）」と添えてください。表示位置や形式は自由です。翻訳した場合は、その旨もお書きください。</p>
        <ReuseScope />

        <h3>個別にご相談いただきたいこと</h3>
        <ul style={{ paddingLeft: '1.4rem' }}>
          <li>作品そのものの商品化・再販売・出版</li>
          <li>作品集としての再配布・販売</li>
          <li>作品群を事業用のシステムに組み込むこと</li>
          <li>独占利用</li>
          <li>取材・出演・コラボレーション・制作依頼</li>
        </ul>
        <p>作品名やURL、どんなふうに使いたいかをお聞かせください。ご相談だけで利用許諾や契約が成立することはありません。</p>
        <a className="button-outline" href={workInquiry('スタジオジンルイ｜作品利用・商用利用・出版・提携のご相談')}>
          メールで相談する
        </a>
        <p>{workEmail}</p>
        <p>ご相談の内容によっては、お返事やご依頼への対応が難しい場合があります。</p>
        <p>個人的な人生相談やカウンセリングは、原則としてお受けしていません。作者を偽ったり、公式の提携があるように見せたりする使い方もお断りします。</p>
      </section>
    </section>
  );
}
