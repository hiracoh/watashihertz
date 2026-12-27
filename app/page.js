import styles from "./home-preview.module.css";
import articles from "../data/articles.json"; // 相対パスで安全（Imageは使わないのでimport不要）
import { pageMetadata, pages } from '@/lib/site';

export const metadata = pageMetadata(pages.home);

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
          <h3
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
          </h3>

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
      {/* ======================= フルブリード・ヒーロー（画面いっぱい） ======================= */}
      <section
        className={styles.hero}
        style={{
          position: "relative",
          width: "100vw",
          height: "100vh",
          marginLeft: "calc(50% - 50vw)",
          marginRight: "calc(50% - 50vw)",
          overflow: "hidden",
          border: "none",
          borderRadius: 0,
          backgroundImage: "url('/washitsu2.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center 60%",
          filter: "saturate(0.88) contrast(1.06)",
        }}
      >
        {/* 比較用のURLフラグメント。写真と既存の効果を一緒に切り抜く。 */}
        <span id="a1" className={styles.anchor} />
        <span id="a" className={styles.anchor} />
        <span id="b" className={styles.anchor} />
        <span id="c" className={styles.anchor} />
        {/* 薄ノイズ */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundImage: "url('/paper-noise.png')",
            backgroundRepeat: "repeat",
            backgroundSize: "256px 256px",
            opacity: 0.09,
            mixBlendMode: "soft-light",
            pointerEvents: "none",
            zIndex: 1,
          }}
        />

        {/* グラデーション */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "linear-gradient(to bottom, rgba(255,255,255,0.00) 0%, rgba(255,255,255,0.12) 55%, rgba(255,255,255,0.28) 75%, rgba(255,255,255,0.45) 100%)",
            pointerEvents: "none",
            zIndex: 2,
          }}
        />
      </section>

      {/* ======================= 本文（中央 768px コンテナ） ======================= */}
      <main style={{ maxWidth: 768, margin: "0 auto", padding: "40px 16px" }}>
        {/* サブタイトル・説明文 */}
        <section style={{ textAlign: "center" }}>
          <p
            style={{
              fontSize: "1.25rem",
              fontWeight: 600,
              letterSpacing: "0.06em",
              color: "#222",
              margin: "0 0 1.5rem",
            }}
          >
            自分を生きる、地図を描く。
          </p>

          <p
            style={{
              margin: "0 0 2rem",
              color: "var(--text-secondary)",
              whiteSpace: "pre-line",
              fontWeight: 400,
              lineHeight: 1.7,
            }}
          >
            {`ここは図書室であり瞑想室です。
気になる情報に触れて、少し座って自分に問い、たゆたう次を描く場所。`}
          </p>

          {/* 3つのステップ：画像・文字・矢印を独立させ、画面幅に合わせて調整 */}
          <div className="home-steps" aria-label="探す、知る、自分事する">
            {[
              { image: "/sagasu.webp", label: "探す" },
              { image: "/shiru.webp", label: "知る" },
              { image: "/jibungoto.webp", label: "じぶんごと" },
            ].map((step, index) => (
              <div className="home-steps-part" key={step.label}>
                {index > 0 && (
                  <img className="home-steps-arrow" src="/arrow.webp" alt="" aria-hidden="true" />
                )}
                <div className="home-steps-item">
                  <img className="home-steps-image" src={step.image} alt="" />
                  <span className="home-steps-label">{step.label}</span>
                </div>
              </div>
            ))}
          </div>

          <div
            style={{
              display: "flex",
              gap: "0.75rem",
              flexWrap: "wrap",
              justifyContent: "center",
            }}
          >
            <a href="/plans" className="button-primary">
              サポートを見る
            </a>
            <a href="/content" className="button-outline">
              コンテンツへ
            </a>
          </div>
        </section>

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
      </main>
    </>
  );
}
