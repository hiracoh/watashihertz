import ContentReveal from '@/components/ContentReveal';
import Image from 'next/image';
import ArticleTitleFit from './ArticleTitleFit';
import articlesData from '@/data/articles.json';

// タグ一覧を集めるユーティリティ
const collectTags = (items) => {
  const set = new Set();
  items.forEach(a => (a.tags || []).forEach(t => set.add(t)));
  return Array.from(set).sort();
};

// （任意）後付けサマリー辞書：JSONにsummaryが無いときの保険
const customSummaries = {
  "https://note.com/hiracoh/n/n30bdf42b4dee": "SNSの炎上に見る、現代を生きる人間とは。",
  "https://note.com/hiracoh/n/n4d32a54331e6": "人間って実は…AIだった!?",
};

function noteLink(href, englishNote) {
  if (!englishNote || !href.startsWith('https://note.com/')) return href;
  const url = new URL(href);
  url.searchParams.set('hl', 'en');
  return url.href;
}

export default function ArticleContent({ tab = 'articles', q = '', tag = '', englishNote = false }) {
  const languageQuery = englishNote ? '&hl=en' : '';

  const tabs = [
  { key: 'articles', label: '記事', href: englishNote ? '/content?hl=en' : '/content' },
  { key: 'encyclopedias', label: '図鑑・雑誌', href: '/encyclopedias' },
    { key: 'cards', label: 'カード', href: '/cards' },
];

  // ===== 記事：JSONから作成（新しい順） =====
  const all = (articlesData || [])
    .filter(a => !a.featured)
    .slice()
    .sort((a, b) => (b.date || '').localeCompare(a.date || ''));

  let items = all;
  if (tag) items = items.filter(a => (a.tags || []).includes(tag));
  if (q) {
    items = items.filter(a => {
      const hay = [a.title || '', a.summary || '', (a.tags || []).join(' ')].join(' ').toLowerCase();
      return hay.includes(q);
    });
  }

  const articles = items.map(item => ({
    title: item.title,
    link: noteLink(item.url, englishNote),
    pubDate: item.date,
    thumb: item.thumb,
    summary: item.summary || '',
    tags: item.tags || [],
    charCount: item.charCount || null,
  }));

  const allTags = collectTags(all);

  return (
    <section>
      <h1 style={{ fontSize: '1.5rem', marginTop: 0 }}>コンテンツ</h1>

      {/* タブ */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', margin: '0.75rem 0 1rem' }}>
        {tabs.map(t => {
          const active = tab === t.key;
          return (
            <a
              key={t.key}
href={t.href}
style={{
                textDecoration: 'none',
                padding: '0.4rem 0.75rem',
                borderRadius: 999,
                border: active ? '1px solid #222' : '1px solid #ddd',
                background: active ? 'var(--card)' : 'var(--ivory)',
                color: 'var(--ink)',
              }}
            >
              {t.label}
            </a>
          );
        })}
      </div>

      {/* ===== 本体：記事 ===== */}
      {tab === 'articles' && (
        <div>
          <h2 style={{ marginTop: 0 }}>記事</h2>
          <p style={{ color: 'var(--muted)' }}>
            note記事をテーマ別に整理し並べています（クリックでnoteに移動）。
          </p>

          {/* ① 検索フォーム */}
          <form action="/content" method="get" style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
            <input type="hidden" name="tab" value="articles" />
            {englishNote && <input type="hidden" name="hl" value="en" />}
            <input
              name="q"
              aria-label="記事をキーワードで検索"
              defaultValue={q}
              placeholder="キーワード検索（例：嫉妬 / 選択）"
              style={{ flex: 1, minWidth: 0, padding: '0.55rem 0.75rem', borderRadius: 10, border: '1px solid #ddd' }}
            />
            <button
              type="submit"
              style={{ whiteSpace: 'nowrap', padding: '0.55rem 0.9rem', borderRadius: 10, border: '1px solid var(--button-outline)', background: 'var(--card)' }}
            >
              検索
            </button>
          </form>

          {/* ② タグ一覧 */}
          <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', margin: '0.75rem 0' }}>
            <a
              href={`/content?tab=articles${languageQuery}`}
              style={{
                fontSize: 14,
                padding: '0.25rem 0.6rem',
                borderRadius: 999,
                border: '1px solid #ddd',
                textDecoration: 'none',
                color: tag ? 'var(--ink)' : 'var(--card)',
                background: tag ? 'var(--card)' : 'var(--ink)',
              }}
            >
              すべて
            </a>
            {allTags.map(t => (
              <a
                key={t}
                href={`/content?tab=articles&tag=${encodeURIComponent(t)}${languageQuery}`}
                style={{
                  fontSize: 14,
                  padding: '0.25rem 0.6rem',
                  borderRadius: 999,
                  border: '1px solid #ddd',
                  textDecoration: 'none',
                  background: tag === t ? 'var(--ink)' : 'var(--card)',
                  color: tag === t ? 'var(--card)' : 'var(--ink)',
                }}
              >
                {t}
              </a>
            ))}
          </div>

          {/* ③ 件数 */}
          <div style={{ color: 'var(--text-subtle)', fontSize: 13, margin: '0.25rem 0 0.75rem' }}>
            {articles.length} 件
            {tag ? `（タグ: ${tag}）` : ''}
            {q ? `（検索: ${q}）` : ''}
          </div>

          {/* ④ カード一覧 */}
          <ContentReveal kind="article"
            style={{
              display: 'grid',
              gap: '1rem',
              gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 280px), 1fr))',
              marginTop: '1rem',
            }}
          >
            {articles.length > 0 && <ArticleTitleFit key={JSON.stringify([q, tag])} />}
            {articles.map((a, index) => (
              <article
                data-reveal-unit
                data-reveal-initial={index < 3 ? '' : undefined}
                key={a.link}
                style={{ background: 'var(--card)', border: '1px solid var(--border-soft)', borderRadius: 12, overflow: 'hidden' }}
              >
                {/* ▼ サムネ */}
                <div
                  style={{
                    position: 'relative',
                    width: '100%',
                    height: 0,
                    paddingBottom: '56.25%', // 16:9
                    background: '#f4f2ed',
                    overflow: 'hidden',
                  }}
                >
                  {a.thumb && (
                    <Image
                      src={a.thumb}
                      alt=""
                      fill
                      sizes="(min-width: 960px) 294px, (min-width: 912px) calc(33.333vw - 26px), (min-width: 616px) calc(50vw - 30px), calc(100vw - 42px)"
                      style={{ objectFit: 'cover' }}
                      loading={index === 0 ? 'eager' : 'lazy'}
                      fetchPriority={index === 0 ? 'high' : undefined}
                    />
                  )}

                  {/* ★ 文字数マスクエリア */}
                  {a.charCount && (
                    <div
                      style={{
                        position: 'absolute',
                        bottom: 0,
                        left: 0,
                        width: '100%',
                        background:
                          'linear-gradient(to top, rgba(0,0,0,0.65) 0%, rgba(0,0,0,0.0) 90%)',
                        color: 'var(--button-text)',
                        padding: '0.4rem 0.8rem',
                        fontSize: 13,
                        fontWeight: 500,
                        display: 'flex',
                        justifyContent: 'flex-start',
                        alignItems: 'flex-end',
                        boxSizing: 'border-box',
                        borderBottomLeftRadius: 12,
                        borderBottomRightRadius: 12,
                      }}
                    >
                      <span style={{ opacity: 0.9 }}>
                        {a.charCount.toLocaleString()}字
                      </span>
                    </div>
                  )}
                </div>

                {/* ▼ テキスト */}
                <div style={{ padding: '1rem' }}>
                  <h3 data-article-title style={{ margin: '0 0 0.25rem' }}>
                    <a
                      href={a.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{ textDecoration: 'none', color: 'var(--ink)', fontSize: 'calc(1em * var(--article-title-scale, 1))', overflowWrap: 'anywhere' }}
                    >
                      {a.title}
                    </a>
                  </h3>

                  <div
                    style={{
                      color: 'var(--text-subtle)',
                      fontSize: 12,
                      margin: '0 0 0.5rem',
                      display: 'flex',
                      gap: 8,
                      alignItems: 'center',
                      flexWrap: 'wrap',
                    }}
                  >
                    {(a.tags && a.tags.length > 0) && (
                      <span>{a.tags.join(' / ')}</span>
                    )}
                  </div>

                  {a.summary && (
                    <p style={{ color: 'var(--text-secondary)', margin: '0 0 0.75rem' }}>
                      {a.summary}
                    </p>
                  )}

                  <a
                    href={a.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      display: 'inline-block',
                      padding: '0.4rem 0.8rem',
                      borderRadius: 8,
                      background: 'var(--button-bg)',
                      color: 'var(--button-text)',
                      fontSize: 14,
                      textDecoration: 'none',
                    }}
                  >
                    noteで読む →
                  </a>
                </div>
              </article>
            ))}
          </ContentReveal>

          <p style={{ color: 'var(--text-subtle)', fontSize: 13, marginTop: '0.75rem' }}>
            すべての記事：{' '}
            <a
              href="https://note.com/hiracoh"
              target="_blank"
              rel="noopener noreferrer"
            >
              noteプロフィール
            </a>
          </p>
        </div>
      )}

      {/* ===== 音声 ===== */}
      {tab === 'audio' && (
        <div>
          <h2>音声</h2>
          <p style={{ color: 'var(--muted)' }}>ここに音声（ポッドキャスト等）を並べます。</p>
          <audio controls src="" style={{ width: '100%' }} />
        </div>
      )}

      {/* ===== カード ===== */}
      {tab === 'cards' && (
        <div>
          <h2>カード（一言メモ）</h2>
          <div
            style={{
              display: 'grid',
              gap: '0.75rem',
              gridTemplateColumns: 'repeat(auto-fit, minmax(220px,1fr))',
            }}
          >
            {[1, 2, 3].map(i => (
              <div
                key={i}
                style={{ background: 'var(--card)', border: '1px solid var(--border-soft)', borderRadius: 12, padding: '0.9rem' }}
              >
                <div style={{ fontWeight: 600 }}>カード {i}</div>
                <div style={{ color: 'var(--muted)', marginTop: '0.25rem' }}>
                  “違っても同じでも自分は自分”
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
