import PlansBody, { workLinkStyle } from '@/components/PlansBody';
import MenuLink from '@/components/MenuLink';
import { pages, pageMetadata } from '@/lib/site';

export const metadata = pageMetadata(pages.englishSupport);

export default function Plans() {
  return (
    <PlansBody english title={pages.englishSupport.title} intro={pages.englishSupport.description} heading="Enjoying the Works">
      <li><MenuLink style={workLinkStyle} href="/en#works">Works</MenuLink></li>
    </PlansBody>
  );
}
