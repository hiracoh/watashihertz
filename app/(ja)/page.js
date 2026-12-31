import articles from "@/data/articles.json";
import HomeIntro from "@/components/HomeIntro";
import { pageMetadata, pages, homeLanguages } from '@/lib/site';

const pinterestVerification = process.env.PINTEREST_DOMAIN_VERIFY?.trim();

export const metadata = {
  ...pageMetadata({ ...pages.home, languages: homeLanguages }),
  ...(pinterestVerification && { other: { 'p:domain_verify': pinterestVerification } }),
};

// ガイド用の最小カード
function ArticleCardInline({ a }) {
  return (
    <article
      style={{
        border: "1px solid #eee",
        borderRadius: 16,
        padding: 16,
        background: "#fff",
      }}
    >
      <div style={{ display: "flex", gap: 12 }}>
        {a.thumb && (
          <img
            src={a.thumb}
            alt=""
            style={{
              width: 96,
              height: 96,
              objectFit: "cover",
              borderRadius: 12,
              border: "1px solid #eee",
            }}
          />
        )}
        <div style={{ flex: 1, minWidth: 0, overflowWrap: "anywhere" }}>
          <h2
            style={{
              margin: "0 0 4px",
              fontSize: 16,
              fontWeight: 600,
              whiteSpace: "nowrap",
              textOverflow: "ellipsis",
              overflow: "hidden",
            }}
          >
            {a.title}
            {a.featured && (
              <span
                style={{
                  marginLeft: 8,
                  fontSize: 11,
                  padding: "2px 8px",
                  border: "1px solid #ddd",
                  borderRadius: 999,
                  verticalAlign: "middle",
                }}
              >
                ガイド
              </span>
            )}
          </h2>

          {/* 要約文 */}
          {a.summary && (
            <p style={{ margin: 0, opacity: 0.7, fontSize: 14 }}>{a.summary}</p>
          )}

          {/* ★ charCount（文字数）と date（日付）は削除済み */}
          <div
            style={{
              marginTop: 8,
              display: "flex",
              gap: 8,
              fontSize: 12,
              opacity: 0.7,
            }}
          >
            {(a.tags || []).length > 0 && <span>{a.tags.join(" / ")}</span>}
          </div>

          {/* 記事リンク */}
          <div style={{ marginTop: 12 }}>
            <a
              href={a.url}
              style={{
                padding: "8px 12px",
                border: "1px solid #333",
                borderRadius: 12,
                fontSize: 14,
                textDecoration: "none",
                color: "var(--ink)",
              }}
            >
              記事を読む
            </a>
          </div>
        </div>
      </div>
    </article>
  );
}

export default function Home() {
const featured = Array.isArray(articles)
  ? articles.filter((a) => a.featured)
  : [];
  return (
    <>
      <HomeIntro />
      <div style={{ maxWidth: 768, margin: "0 auto", padding: "0 16px 40px" }}>
        {/* --- ガイド固定表示（featured 全部） --- */}
        {featured.length > 0 && (
          <section style={{ marginTop: 24 }}>
           <div style={{ display: "grid", gridTemplateColumns: "minmax(0, 1fr)", gap: 16 }}>
              {featured.map((a) => (
                <ArticleCardInline key={a.id} a={a} />
              ))}
            </div>
          </section>
        )}
      </div>
    </>
  );
}
