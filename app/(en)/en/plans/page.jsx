import PlansBody, { workLinkStyle } from '@/components/PlansBody';
import MenuLink from '@/components/MenuLink';
import { workDescriptions } from '@/lib/englishPages';
import { pages, pageMetadata } from '@/lib/site';

export const metadata = pageMetadata(pages.englishSupport);

export default function Plans() {
  return (
    <PlansBody english title={pages.englishSupport.title} intro="All cards at Studio Jinrui are free to view." heading="Enjoying the Works">
      {[
        [pages.englishCards, workDescriptions.cards],
        [pages.englishDaily, workDescriptions.daily],
        [pages.englishBooks, workDescriptions.books],
      ].map(([page, description]) => (
        <li key={page.path}>
          <MenuLink style={workLinkStyle} href={page.path}>{page.title}</MenuLink>: {description}
        </li>
      ))}
      <li>
        <a style={workLinkStyle} href={pages.articles.path + '?hl=en'}>Articles</a>: {workDescriptions.articles}
      </li>
    </PlansBody>
  );
}
