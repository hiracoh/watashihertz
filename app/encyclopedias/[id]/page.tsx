import { bookPath } from '@/lib/workPaths';
import ItemLink from './ItemLink';
import catalog from '@/data/encyclopedias.json';
import { pageMetadata, pages } from '@/lib/site';
import ContentReveal from '@/components/ContentReveal';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { encyclopediaData } from '@/data/encyclopedias/index';
import MagazinePage from './MagazinePage';
import type { MagazineBook } from './FashionMagazine';
import styles from './page.module.css';
import InterludeBlock from './InterludeBlock';
import type { Interlude } from '@/data/interludes';

type ComparisonItem = {
  number: string;
  leftImage: string;
  rightImage: string;
  description: string;
};
export const dynamicParams = false;

export function generateStaticParams() {
  return Object.keys(encyclopediaData).map(id => ({ id }));
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const book = encyclopediaData[id as keyof typeof encyclopediaData];
  if (!book) notFound();

  // The listing supplies the published title and cover, including magazine covers.
  const entry = catalog.find(item => item.id === id);
  const intro = 'magazineIntro' in book ? book.magazineIntro : book.intro;
  return pageMetadata({
    path: bookPath(id),
    title: entry?.title ?? book.title,
    description: entry?.cover.lead ?? intro.text[0] ?? pages.books.description,
    image: entry?.cover.image ?? book.cover.image,
  });
}

export default async function EncyclopediaPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const book =
    encyclopediaData[id as keyof typeof encyclopediaData];

  if (!book) {
  notFound();
}

if (book.type === 'magazine') {
  return <MagazinePage book={book as MagazineBook} />;
}
  
const items = book.items as Array<{
  id: string;
  number: string;
  category?: string;
  title: string;
  description?: string;
  image?: string;
}>;

const interludes: Interlude[] =
  'interludes' in book
    ? (book.interludes as Interlude[])
    : [];

const renderInterludes = (
  position: 'before' | 'after',
  anchor: string
) =>
  interludes
    .filter((interlude) => interlude[position] === anchor)
    .map((interlude) => (
      <InterludeBlock
        key={interlude.id}
        interlude={interlude}
      />
    ));

const hasBeforeComparisons = interludes.some(
  (interlude) => interlude.before === 'comparisons'
);

const comparisons: ComparisonItem[] =
  'comparisons' in book
    ? (book.comparisons as ComparisonItem[])
    : [];
  const groups: Array<{
  category?: string;
  items: typeof items;
}> = [];

items.forEach((item) => {
  const category = item.category?.trim() || undefined;
  const lastGroup = groups[groups.length - 1];

  if (!lastGroup || lastGroup.category !== category) {
    groups.push({
      category,
      items: [item],
    });
  } else {
    lastGroup.items.push(item);
  }
});

return (
  <ContentReveal as="main" kind="spread"
  className={styles.paperPage}
  style={{
        maxWidth: 1200,
        margin: '0 auto',
        padding: '32px 20px 80px',
      }}
    >
      {/* 図鑑一覧へ戻る */}
      <Link
        href="/encyclopedias"
        style={{
          display: 'inline-block',
          marginBottom: 28,
          color: '#766d61',
          textDecoration: 'none',
          fontSize: 14,
        }}
      >
        ← 図鑑・雑誌一覧へ
      </Link>

      {/* ===== あらすじページ ===== */}
      <article data-reveal-unit data-reveal-initial=""
  className={styles.introPage}
  style={{
          position: 'relative',
          overflow: 'hidden',
          minHeight: 600,
          padding: '64px 48px',
          border: '1px solid #c9c0af',
          borderRadius: 8,

          /* 仮の紙 */
          background: `
  radial-gradient(circle at 20% 18%, rgba(120,90,55,0.025) 0 1px, transparent 1.6px),
  radial-gradient(circle at 72% 34%, rgba(120,90,55,0.02) 0 1px, transparent 1.5px),
  repeating-linear-gradient(
    8deg,
    rgba(120,95,65,0.018) 0 1px,
    transparent 1px 7px
  ),
  radial-gradient(
    ellipse at center,
    rgba(255,255,255,0) 68%,
    rgba(133,92,48,0.055) 100%
  ),
  linear-gradient(135deg, #faf7ef 0%, #f2eadc 100%)
`,

          boxShadow: '0 12px 35px rgba(70, 55, 35, 0.12)',
        }}
      >
        {/* 背景マーク */}
        {book.intro.design?.backgroundMark && (
          <Image
            src={book.intro.design.backgroundMark}
            alt=""
            fill
            sizes="900px"
            style={{
              objectFit: 'contain',
              opacity: book.intro.design.backgroundOpacity ?? 0.08,
              pointerEvents: 'none',
              zIndex: 0,
            }}
          />
        )}

        {/* 図鑑名 */}
        <div
          style={{
            position: 'relative',
            zIndex: 1,
            marginBottom: 40,
            textAlign: 'center',
          }}
        >
          <div
            style={{
              marginBottom: 12,
              letterSpacing: '0.2em',
              color: '#968875',
            }}
          >
            {book.title}
          </div>

          <h1
  className={styles.introTitle}
  style={{
              margin: 0,
              fontSize: 32,
              lineHeight: 1.5,
              letterSpacing: '0.08em',
              color: '#403a32',
            }}
          >
            {book.intro.title}
          </h1>
        </div>

        {/* あらすじ本文 */}
       {/* あらすじ本文 */}
<div
  className={styles.introText}
  style={{
    position: 'relative',
    zIndex: 1,
    maxWidth: 620,
    margin: '0 auto',
    fontSize: 16,
    lineHeight: 2.2,
    color: '#514a41',
  }}
>
  {book.intro.text.map((paragraph, index) => (
    <p
      key={index}
      style={{
        margin: index === 0 ? 0 : '16px 0 0',
      }}
    >
      {paragraph}
    </p>
  ))}
</div>
        {/* あらすじイラスト */}
        {book.intro.image && (
          <div
            style={{
              position: 'relative',
              zIndex: 1,
              width: '100%',
              maxWidth: 620,
              aspectRatio: '3 / 2',
              margin: '48px auto 0',
            }}
          >
            <Image
              src={book.intro.image}
              alt={book.intro.title}
              fill
              sizes="(max-width: 900px) 100vw, 620px"
              style={{
                objectFit: 'contain',
              }}
            />
          </div>
        )}

        {/* 本編への入口 */}
        <div
          style={{
            position: 'relative',
            zIndex: 1,
            marginTop: 64,
            textAlign: 'center',
          }}
        >
          <a
            href="#encyclopedia-items"
            style={{
              display: 'inline-block',
              padding: '12px 28px',
              border: '1px solid #8d806d',
              borderRadius: 999,
              color: '#514a41',
              textDecoration: 'none',
              letterSpacing: '0.08em',
              background: 'rgba(255,255,255,0.35)',
            }}
          >
            図鑑をひらく
          </a>
        </div>
      </article>

      {/* ===== 図鑑本編：今は仮 ===== */}
      <section
        id="encyclopedia-items"
        style={{
          marginTop: 80,
        }}
      >
        <h2
          style={{
            marginBottom: 32,
            fontSize: 24,
            color: '#403a32',
          }}
        >
          {book.title}
        </h2>

{renderInterludes('before', 'items')}

<div>
  {groups.map((group, groupIndex) => (
    <div key={groupIndex}>
      {group.category &&
  renderInterludes('before', `category:${group.category}`)}

     {/* カテゴリー見出し */}
{group.category && (
  <h3
    className={styles.encyclopediaCategory}
    style={{
      margin: '180px 0 40px',
      textAlign: 'center',
      color: '#403a32',
    }}
  >
    {group.category}
  </h3>
)}
      {/* 各カテゴリー内の図鑑イラスト */}
<div
  className={
    'columns' in book && book.columns === 2
      ? styles.encyclopediaGrid
      : styles.encyclopediaGridSingle
  }
>        {group.items.map((item) => (
          <article data-reveal-unit
            id={item.id}
            className={styles.itemTarget}
            key={item.id}
            style={{
              padding: 24,
              borderBottom: '1px solid #ddd4c5',
              minWidth: 0,
            }}
          >
            <div
              className={styles.encyclopediaNumber}
              style={{
                marginBottom: 8,
                color: '#9a8c79',
                letterSpacing: '0.12em',
              }}
            >
              {item.number}
              <ItemLink id={item.id} title={item.title} />
            </div>

            {item.image && (
              <div
                style={{
                  position: 'relative',
                  width: '100%',
                  maxWidth: 420,
                  aspectRatio: '1 / 1',
                  margin: '0 auto 20px',
                }}
              >
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  sizes="(max-width: 700px) 90vw, 420px"
                  style={{
                    objectFit: 'contain',
                  }}
                />
              </div>
            )}

            <h3
              className={styles.encyclopediaTitle}
              style={{
                margin: '0 0 4px',
                color: '#403a32',
              }}
            >
              {item.title}
            </h3>

            {item.description !== undefined && (
              <p
                className={styles.encyclopediaDescription}
                style={{
                  margin: 0,
                  lineHeight: 1.9,
                  color: '#666057',
                }}
              >
                {item.description}
              </p>
            )}
          </article>
        ))}
      </div>

      
{group.category &&
  renderInterludes('after', `category:${group.category}`)}

    </div>
  ))}
</div>
      </section>
    {renderInterludes('after', 'items')}

{comparisons.length > 0 &&
  renderInterludes('before', 'comparisons')}
    {comparisons.length > 0 && (
  <section
    className={styles.comparisonSection}
    style={{
      marginTop: hasBeforeComparisons ? 0 : undefined,
    }}
  >
    {comparisons.map((comparison, index) => (
      <article data-reveal-unit
        key={index}
        className={styles.comparisonSpread}
      >
        <div className={styles.comparisonNumber}>
          {comparison.number}
        </div>

        <div className={styles.comparisonImages}>
          <div className={styles.comparisonImage}>
            <Image
              src={comparison.leftImage}
              alt={`${comparison.number} 左側`}
              fill
              sizes="(max-width: 700px) 45vw, 540px"
              style={{ objectFit: 'contain' }}
            />
          </div>

          <div className={styles.comparisonImage}>
            <Image
              src={comparison.rightImage}
              alt={`${comparison.number} 右側`}
              fill
              sizes="(max-width: 700px) 45vw, 540px"
              style={{ objectFit: 'contain' }}
            />
          </div>
        </div>

        <p className={styles.comparisonDescription}>
          {comparison.description}
        </p>
      </article>
    ))}
   </section>
)}

{comparisons.length > 0 &&
  renderInterludes('after', 'comparisons')}

    </ContentReveal>
  );
}
