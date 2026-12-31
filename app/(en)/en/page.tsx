import HomeIntro from '@/components/HomeIntro';
import MenuLink from '@/components/MenuLink';
import ReuseScope from '@/components/ReuseScope';
import { pages, pageMetadata } from '@/lib/site';
import { works } from '@/lib/englishWorks';
import styles from './page.module.css';

export const metadata = pageMetadata(pages.english);

export default function EnglishPage() {
  return (
    <>
      <HomeIntro english />
      <div className={styles.guide}>
        <MenuLink href={pages.englishGuide.path}>{pages.englishGuide.title}</MenuLink>
      </div>
      <article className={styles.reader}>
        <h2 id="works">Works</h2>
        <p>These works are observations and reflections, not diagnoses or instructions on how to live. Explore them at your own pace.</p>
        <div className={styles.collections}>
          <MenuLink href={pages.englishCards.path}>Cards</MenuLink>
          <MenuLink href={pages.englishBooks.path}>Illustrated Guides</MenuLink>
          <a href={pages.articles.path + '?hl=en'}>Articles <small>(list in Japanese)</small></a>
        </div>
        <ul className={styles.workIndex}>
          {works.map(work => (
            <li key={work.id}>
              <MenuLink id={work.id} href={work.path}>{work.title}</MenuLink>
            </li>
          ))}
        </ul>
        <ReuseScope english />
      </article>
    </>
  );
}
