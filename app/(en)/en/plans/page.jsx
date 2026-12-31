import PlansBody, { workLinkStyle } from '@/components/PlansBody';
import MenuLink from '@/components/MenuLink';
import { futureWorkLinks } from '@/lib/englishPages';
import { pages, pageMetadata } from '@/lib/site';

export const metadata = pageMetadata(pages.englishSupport);

export default function Plans() {
  return (
    <PlansBody english title={pages.englishSupport.title} intro={pages.englishSupport.description} heading="Enjoying the Works">
      {[pages.englishCards, pages.englishDaily, pages.englishBooks].map((page, index) => (
        <li key={page.path}>
          <MenuLink style={workLinkStyle} href={page.path}>{page.title}</MenuLink>{' '}
          {futureWorkLinks[index]}
        </li>
      ))}
      <li>
        <a style={workLinkStyle} href={pages.articles.path + '?hl=en'}>Articles</a>{' '}
        <span>(list in Japanese)</span> {futureWorkLinks[3]}{' '}
        English translations are available for some articles on note.
      </li>
    </PlansBody>
  );
}
