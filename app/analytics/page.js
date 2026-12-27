import { pageMetadata } from '@/lib/site';

// Keep the notice outside the list of pages counted by the analytics hook.
export const metadata = pageMetadata({
  path: '/analytics',
  title: 'アクセス解析',
  description: 'スタジオジンルイが閲覧状況を集計する目的、送信する情報、計測を止める方法をご案内します。',
});

const heading = { fontSize: '1.125rem', margin: '2rem 0 0.5rem' };

export default function AnalyticsPage() {
  return (
    <article style={{ maxWidth: '40rem', margin: '0 auto', paddingBlock: '1rem', lineHeight: 1.9 }}>
      <h1 style={{ fontSize: '1.5rem', margin: '0 0 1rem' }}>アクセス解析</h1>
      <p>
        作品を見つけやすくするため、Umami Cloud（Umami Software, Inc.）を使い、
        訪問者数や閲覧数、どの作品がどこから読まれたかを集計しています。
      </p>

      <h2 style={heading}>Umamiに送る情報</h2>
      <p>
        閲覧ページのURL、訪問元のサイトや直前のページ、投稿を示す一部の情報（UTM）を送ります。
        検索語や絞り込みのタグ、自由記述は送りません。解析用のCookieは使いません。
      </p>
      <p>
        Umamiは通信時のIPアドレスやブラウザ情報から、訪問を数えるための識別子やおおよその地域を算出します。
        通常の解析記録にIPアドレスは残りませんが、Umamiやその委託先が運用・安全対策のログに記録することがあります。
      </p>
      <p>
        解析データはEU（フランクフルト）に6か月保存されます。
        通信や保守のためにEU域外で処理されることもあります。
      </p>

      <h2 style={heading}>サイトの表示に伴う通信</h2>
      <p>
        ページの配信と安全対策にはVercel、字体の表示にはGoogle Fontsを利用しています。
        それぞれにIPアドレスやブラウザ情報、リクエスト先のURLなどが伝わります。
        記事の検索語やタグは検索のために当サイトのサーバーに届きます。
      </p>

      <h2 style={heading}>計測を止めるには</h2>
      <p>
        ブラウザでDo Not TrackまたはGlobal Privacy Controlを有効にすると、
        当サイトがその設定を検出した場合にUmamiへの送信を止めます。
      </p>
      <p>
        ご質問は<a href="https://note.com/hiracoh/message" rel="noreferrer"
          style={{ color: 'inherit', textUnderlineOffset: '0.2em' }}>noteの問い合わせ窓口</a>へお寄せください。
      </p>
    </article>
  );
}
