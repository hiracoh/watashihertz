// Only record exceptions to the default. Each entry has href, japanese and english.
const exceptions = [];

export default function ReuseScope({ english = false }) {
  return (
    <>
      {english ? (
        <>
          <p>Our publicly available cards, illustrated guides and magazines are generally free to use. This includes new works we create in the same way. For articles on note, only Studio Jinrui’s own writing and original material are covered. Excerpts from manga and other third-party material are excluded.</p>
          <p>Paid products are excluded. If a work also appears in a paid product, you can still use the version we’ve made freely available. We can’t guarantee that every work is free of third-party rights.</p>
        </>
      ) : (
        <>
          <p>公開しているカード・図鑑・雑誌は、原則として無料利用の対象です。今後も同じ方法で制作し、公開する作品には、この方針が適用されます。note記事は、スタジオ独自の文章・素材に限ります。漫画など、第三者の作品からの引用部分は対象外です。</p>
          <p>有料商品は対象外です。ただし、商品にも収録されている作品は、無料公開版を引き続きご利用いただけます。第三者の権利に関わる問題が一切ないことを保証するものではありません。</p>
        </>
      )}
      {exceptions.length > 0 && (
        <>
          <p>{english ? 'Other exceptions to free use' : 'このほか、無料利用の対象外となる作品'}</p>
          <ul>
            {exceptions.map(work => (
              <li key={work.href}>
                <a href={work.href} style={{ color: 'inherit' }}>{english ? work.english : work.japanese}</a>
              </li>
            ))}
          </ul>
        </>
      )}
    </>
  );
}
