import { englishBooks } from '@/lib/englishWorks';
import { pages, pageMetadata } from '@/lib/site';
import MenuLink from '@/components/MenuLink';
import styles from '../page.module.css';

export const metadata = pageMetadata(pages.englishBooks);

export default function IllustratedGuidesPage() {
  return (
    <article className={styles.reader}>
      <h1>{pages.englishBooks.title}</h1>
      {englishBooks.map(book => (
        <section key={book.id}>
          <h2 lang={book.lang}>{book.title}</h2>
          <p>Selected entries in English</p>
          <ul className={styles.workIndex}>
            {book.items.map(work => (
              <li key={work.id}><MenuLink href={work.path}>{work.title}</MenuLink></li>
            ))}
          </ul>
          <a href={book.href} hrefLang="ja">See the full guide in Japanese</a>
        </section>
      ))}
    </article>
  );
}
