import Image from 'next/image';
import MenuLink from '@/components/MenuLink';
import { notFound } from 'next/navigation';
import CardItem from '@/components/CardItem';
import ShareLink from '@/components/ShareLink';
import { works } from '@/lib/englishWorks';
import { pageMetadata, siteUrl } from '@/lib/site';
import styles from '../page.module.css';

export const dynamicParams = false;
type Props = { params: Promise<{ id: string }> };

export function generateStaticParams() {
  return works.map(({ id }) => ({ id }));
}

async function getWork({ params }: Props) {
  const { id } = await params;
  const work = works.find(item => item.id === id);
  if (!work) notFound();
  return work;
}

export async function generateMetadata(props: Props) {
  const work = await getWork(props);
  return pageMetadata({
    english: true,
    path: work.path,
    title: work.title,
    description: work.text,
    image: work.image,
    imageAlt: work.alt,
    // A book fragment is a reading position, not a separate language edition.
    languages: work.card ? { en: work.path, ja: work.href } : undefined,
  });
}

function imageMetadata(work: (typeof works)[number]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'ImageObject',
    contentUrl: new URL(work.image, siteUrl).href,
    license: new URL('/en#use', siteUrl).href,
    acquireLicensePage: new URL(work.path, siteUrl).href,
    creditText: 'Studio Jinrui (studiojinrui.com)',
    creator: { '@type': 'Organization', name: 'Studio Jinrui', url: siteUrl },
  };
}

export default async function EnglishWorkPage(props: Props) {
  const work = await getWork(props);
  return (
    <article lang="en" className={styles.reader + ' ' + (work.card ? styles.cardDetail : styles.detail)}>
      <script type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(imageMetadata(work)).replaceAll('<', '\\u003c') }} />
      {work.card ? (
        <CardItem card={work.card} translation={work} detail
          imageDisplay={{ sizes: '(max-width: 500px) calc(100vw - 100px), 384px', fetchPriority: 'high' }} />
      ) : (
        <>
          <h1>{work.title}</h1>
          <figure>
            <Image src={work.image} alt={work.alt} width={work.width} height={work.height}
              sizes="(max-width: 560px) calc(100vw - 40px), 520px" fetchPriority="high" />
            {work.caption && <figcaption>{work.caption}</figcaption>}
          </figure>
          <p>{work.text}</p>
        </>
      )}
      <div className={styles.actions}>
        <ShareLink href={new URL(work.path, siteUrl).href} title={work.title} english />
        <a href={work.download} download>Save image</a>
      </div>
      <nav aria-label="Work links">
        <MenuLink href={work.card ? '/en/cards' : '/en/encyclopedias'}>
          {work.card ? '← Cards' : '← Illustrated Guides'}
        </MenuLink>
        <a href={work.href} hrefLang="ja">Original in Japanese · <span lang="ja">{work.original}</span></a>
        <MenuLink href="/en/plans#use">Use of our work</MenuLink>
      </nav>
    </article>
  );
}
