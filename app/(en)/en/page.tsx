import HomeIntro from '@/components/HomeIntro';
import MenuLink from '@/components/MenuLink';
import CardItem from '@/components/CardItem';
import ReuseScope from '@/components/ReuseScope';
import Image from 'next/image';
import { pages, pageMetadata, homeLanguages } from '@/lib/site';
import { works } from '@/lib/englishWorks';
import styles from './page.module.css';

export const metadata = pageMetadata({ ...pages.english, languages: homeLanguages });

export default function EnglishPage() {
  return (
    <>
      <HomeIntro english />
      <article className={styles.reader}>
        <h2 id="works">Works</h2>
        <p>These works are observations and reflections, not diagnoses or instructions on how to live. Explore them at your own pace.</p>
        <div className={styles.works}>
          {works.map((work, index) =>
            work.card ? (
              <MenuLink key={work.id} id={work.id} href={work.path} className={styles.tile}>
                <CardItem card={work.card} translation={work}
                  imageDisplay={{
                    sizes: '(max-width: 720px) calc(100vw - 100px), (max-width: 960px) calc(50vw - 96px), 384px',
                    ...(index === 0 && { loading: 'eager', fetchPriority: 'high' }),
                  }} />
              </MenuLink>
            ) : (
              <section key={work.id} id={work.id}>
                <h3><MenuLink href={work.path}>{work.title}</MenuLink></h3>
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
    </>
  );
}
