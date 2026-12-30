import CardItem from '@/components/CardItem';
import ReuseScope from '@/components/ReuseScope';
import Image from 'next/image';
import { pages, pageMetadata } from '@/lib/site';
import { works } from '@/lib/englishWorks';
import styles from './page.module.css';

export const metadata = pageMetadata(pages.english);

export default function EnglishPage() {
  return (
    <article lang="en" className={styles.reader}>
      <a href={pages.support.path} lang="ja" hrefLang="ja">日本語</a>
      <h1>{pages.english.title}</h1>
      <p>{pages.english.description}</p>
      <p>These works are observations and reflections, not diagnoses or instructions on how to live. Explore them at your own pace.</p>
      <a href="#use">Use of our work &amp; collaborations</a>
      <h2>Works</h2>
      <div className={styles.works}>
        {works.map((work, index) =>
          work.card ? (
            <a key={work.id} id={work.id} href={work.path} className={styles.tile}>
              <CardItem card={work.card} translation={work}
                imageDisplay={{
                  sizes: '(max-width: 720px) calc(100vw - 100px), (max-width: 960px) calc(50vw - 96px), 384px',
                  ...(index === 0 && { loading: 'eager', fetchPriority: 'high' }),
                }} />
            </a>
          ) : (
            <section key={work.id} id={work.id}>
              <h3><a href={work.path}>{work.title}</a></h3>
              <figure>
                <Image src={work.image} alt={work.alt} width={work.width} height={work.height}
                  sizes="(max-width: 720px) calc(100vw - 40px), 440px"
                  fetchPriority={index === 0 ? 'high' : undefined} />
                {work.caption && <figcaption>{work.caption}</figcaption>}
              </figure>
              <p>{work.text}</p>
              <a href={work.href} hrefLang="ja">Original in Japanese · <span lang="ja">{work.original}</span></a>
            </section>
          )
        )}
      </div>
      <ReuseScope english />
    </article>
  );
}
