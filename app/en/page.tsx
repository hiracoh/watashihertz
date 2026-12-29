import ReuseScope from '@/components/ReuseScope';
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
        <p>If a work speaks to you, we’d love for you to share it, bring it into a classroom or introduce it to readers in another language.</p>

        <h3>Free to use without contacting us first</h3>
        <p>As a rule, you can use eligible works for free in these ways:</p>
        <ul>
          <li>Feature or repost it on social media, blogs or in the press and other media.</li>
          <li>Use it in lessons, teaching materials, corporate training or paid courses.</li>
          <li>Translate it or introduce it to audiences abroad.</li>
        </ul>
        <p>Please credit “Studio Jinrui (studiojinrui.com)”. You can place and format the credit however you like. If you translate a work, please say it’s a translation.</p>
        <ReuseScope english />

        <h3>When to get in touch</h3>
        <ul>
          <li>Turning a work into a product, reselling it or publishing the work itself</li>
          <li>Redistributing or selling works as a collection</li>
          <li>Integrating a collection of works into a business system</li>
          <li>Exclusive use</li>
          <li>Interviews, appearances, collaborations or commissions</li>
        </ul>
        <p>Tell us which work you have in mind and how you’d like to use it. An inquiry alone doesn’t grant permission or create an agreement.</p>
        <a className="button-outline" href={workInquiry('Studio Jinrui | Licensing, commercial use, publishing and partnerships')}>
          Email us about using our work
        </a>
        <p>{workEmail}</p>
        <p>We may not be able to reply to every inquiry or take on every project.</p>
        <p>We generally don’t take requests for personal life advice or counseling. Please don’t claim authorship of our work or suggest an official partnership where none exists.</p>
      </section>
    </article>
  );
}
