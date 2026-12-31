import MenuLink from "./MenuLink";

export default function HomeIntro({ english = false }) {
  return (
    <>
      {/* 和室の写真と断片を同じ座標で切り抜く */}
      <section
        style={{
          width: "100vw",
          height: "min(100vh, 75vw)",
          marginInline: "calc(50% - 50vw)",
          display: "grid",
          placeItems: "center",
        }}
      >
        <div
          style={{
            width: "min(83.63vw, 111.5vh)",
            aspectRatio: "1211 / 797",
            background: "url('/washitsu2.jpg') center 60% / cover no-repeat",
            mask: "url('/studio-cell-mask.svg') center / contain no-repeat",
          }}
        />
      </section>

      {/* ======================= 本文（中央 768px コンテナ） ======================= */}
      <div className="home-intro" style={{ maxWidth: 768, margin: "0 auto", padding: "40px 16px" }}>
        {/* サブタイトル・説明文 */}
        <section style={{ textAlign: "center" }}>
          <h1
            style={{
              fontSize: "1.25rem",
              fontWeight: 600,
              letterSpacing: english ? "normal" : "0.06em",
              textWrap: english ? "balance" : undefined,
              color: "#222",
              margin: "0 0 1.5rem",
            }}
          >
            {english ? "Living as yourself, drawing your map." : "自分を生きる、地図を描く。"}
          </h1>

          <p
            style={{
              margin: "0 0 2rem",
              color: "var(--text-secondary)",
              whiteSpace: "pre-line",
              fontWeight: 400,
              lineHeight: 1.7,
            }}
          >
            {english
              ? "A place to come across something that catches your attention, sit for a while, ask yourself a question, and sketch what comes next while it's still drifting."
              : "気になる情報に触れて、少し座って自分に問い、たゆたう次を描く場所。"}
          </p>

          {/* 3つのステップ：画像・文字・矢印を独立させ、画面幅に合わせて調整 */}
          <div className="home-steps" aria-label={english ? "Explore, Understand, Where You Come In" : "探す、知る、自分事する"}>
            {[
              { image: "/sagasu.webp", label: english ? "Explore" : "探す" },
              { image: "/shiru.webp", label: english ? "Understand" : "知る" },
              { image: "/jibungoto.webp", label: english ? "Where You Come In" : "じぶんごと" },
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
            <a href={english ? "#works" : "/plans"} className="button-primary">
              {english ? "Explore the Works" : "関わり方を見る"}
            </a>
            {english ? (
              <MenuLink href="/en/plans#use" className="button-outline">Use of Our Work</MenuLink>
            ) : (
              <a href="/content" className="button-outline">コンテンツへ</a>
            )}
          </div>
        </section>
      </div>
    </>
  );
}
