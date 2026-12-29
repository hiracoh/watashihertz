// Add only confirmed public works. Keep the supporting records outside the site.
const approvedWorks = [];

export default function ReuseScope({ english = false }) {
  const scope = english
    ? 'Free use applies only to the public works listed here that Studio Jinrui can license. Paid products, third-party material and works with unverified rights are excluded.'
    : '無料利用の対象は、スタジオジンルイが利用を許諾できる公開作品のうち、ここに掲載したものです。有料商品、第三者の権利が関わる素材、権利関係を確認できていない作品は対象外です。';

  return (
    <>
      <p>{scope}</p>
      {approvedWorks.length ? (
        <ul>
          {approvedWorks.map(work => (
            <li key={work.href}>
              <a href={work.href} style={{ color: 'inherit' }}>{english ? work.english : work.japanese}</a>
            </li>
          ))}
        </ul>
      ) : (
        <p>{english ? 'No works have been cleared for free use yet.' : '現在、無料利用の対象として確認済みの作品はありません。'}</p>
      )}
    </>
  );
}
