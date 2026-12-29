import { workEmail, workInquiry } from '@/lib/workContact';
import Image from 'next/image';
import { pages, pageMetadata } from '@/lib/site';
import { works } from './works';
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
        {works.map((work, index) => (
          <section key={work.id} id={work.id}>
            <h3>{work.title}</h3>
            <figure>
              <Image src={work.image} alt={work.alt} width={work.width} height={work.height}
                sizes="(max-width: 720px) calc(100vw - 40px), 440px"
                fetchPriority={index === 0 ? 'high' : undefined} />
              {work.caption && <figcaption>{work.caption}</figcaption>}
            </figure>
            <p>{work.text}</p>
            <a href={work.href} hrefLang="ja">Original in Japanese · <span lang="ja">{work.original}</span></a>
          </section>
        ))}
      </div>
      <section id="use">
        <h2>Use of our work &amp; collaborations</h2>
        <p>Browsing the works and sharing links to their pages is free. If you’d like to use an illustration or text in a class, training session, publication or other media, or discuss commercial use, translation or a partnership, please email us. Terms depend on the intended use.</p>
        <a className="button-outline" href={workInquiry('Studio Jinrui | Licensing, commercial use, publishing and partnerships')}>
          Email us about using our work
        </a>
        <p>{workEmail}</p>
        <p>We may not be able to reply to every inquiry or take on every project.</p>
        <p>If available, please include the title or link, intended use, medium, audience or distribution, timing and approximate budget. Only include the contact details needed for a reply. An inquiry does not grant permission or create an agreement.</p>
      </section>
    </article>
  );
}
