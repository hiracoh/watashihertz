import PlansBody, { workLinkStyle as linkStyle } from '@/components/PlansBody';
import MenuLink from '@/components/MenuLink';
import { pageMetadata, pages, siteName } from '@/lib/site';

export const metadata = pageMetadata(pages.support);

export default function Plans() {
  return (
    <PlansBody title={pages.support.title} intro={siteName + 'では、すべてのカードを無料でご覧いただけます。'} heading="作品を楽しむ">
      <li><MenuLink style={linkStyle} href="/cards">カード一覧</MenuLink>から、気になる言葉やタグで作品を探せます。</li>
      <li><MenuLink style={linkStyle} href="/gacha">今日の一枚</MenuLink>は、ログイン不要で一日一枚引けます。</li>
      <li><MenuLink style={linkStyle} href="/encyclopedias">図鑑・雑誌</MenuLink>では、一つのテーマを本の形でじっくり読めます。</li>
      <li><MenuLink style={linkStyle} href="/content">記事一覧</MenuLink>から、noteの記事に移動できます。</li>
    </PlansBody>
  );
}
