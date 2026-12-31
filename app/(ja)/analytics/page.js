import AnalyticsNotice, { heading } from '@/components/AnalyticsNotice';
import { pageMetadata, notices } from '@/lib/site';

export const metadata = pageMetadata(notices.ja);

export default function AnalyticsPage() {
  return (
    <AnalyticsNotice title={notices.ja.title}
      contact={{ before: 'ご質問は', label: 'noteの問い合わせ窓口', after: 'へお寄せください。' }}>
      <p>
        作品を見つけやすくするため、Umami Cloud（Umami Software, Inc.）を使い、
        訪問者数や閲覧数、どの作品がどこから読まれたかを集計しています。
      </p>

      <h2 style={heading}>Umamiに送る情報</h2>
      <p>
        サイトの識別情報、閲覧ページのURL、投稿などを示す一部の情報（UTM）を送ります。
        参照元は外部サイトのドメインや当サイト内の直前のページに限ります。
        当サイト内の検索語は送りません。絞り込みのタグや自由記述も送らず、解析用のCookieは使いません。
      </p>
      <p>
        Umamiは通信時のIPアドレスやブラウザ情報から、訪問を数えるための識別子やおおよその地域を算出します。
        通常の解析記録にIPアドレスは残りませんが、Umamiやその委託先が障害調査や安全対策のために別のログに記録することがあります。
      </p>
      <p>
        通常の解析データの保存先はEU（フランクフルト）で、保存・閲覧できる期間は6か月です。
        ログの保存期間は用途によって異なり、通信や保守のためにEU域外で処理されることもあります。
      </p>

      <h2 style={heading}>サイトの表示に伴う通信</h2>
      <p>
        ページの配信と安全対策にはVercel、字体の表示にはGoogle Fonts（Google）を利用しています。
        それぞれにIPアドレスやブラウザ情報、リクエスト先のURLなどが伝わります。
        記事の検索語やタグは検索のために当サイトのサーバーに届きます。
      </p>

      <h2 style={heading}>計測を止めるには</h2>
      <p>
        ブラウザでDo Not TrackまたはGlobal Privacy Controlを有効にすると、
        当サイトがその設定を検出した場合にUmamiへの解析データの送信を止めます。
        サイトの表示に必要な通信や運用・安全対策のログ処理は続きます。
      </p>
    </AnalyticsNotice>
  );
}
