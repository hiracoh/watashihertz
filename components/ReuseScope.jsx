import { workEmail, workInquiry } from '@/lib/workContact';
import styles from './ReuseScope.module.css';

// Only record exceptions to the default. Each entry has href, japanese and english.
const exceptions = [];

export default function ReuseScope({ english = false }) {
  const subject = english
    ? 'Studio Jinrui | Licensing, commercial use, publishing and partnerships'
    : 'スタジオジンルイ｜作品利用・商用利用・出版・提携のご相談';

  return (
    <details className={styles.guide}>
      <summary>
        <h2>{english ? 'Use of our work & collaborations' : '作品を使ってみたい方へ'}</h2>
      </summary>
      <div className={styles.body} id={english ? 'use' : undefined}>
        <h3>{english ? 'Free use' : '無料で使えること'}</h3>
        <p>{english
          ? "As a rule, you're welcome to use our published cards, illustrated guides and magazines for free. This also applies to works we make and publish in the same way in the future. No need to contact us first for these uses:"
          : '公開中のカード・図鑑・雑誌は、原則として無料で使えます。今後、同じ方法で制作・公開する作品も対象です。次の用途なら、事前のご連絡は不要です。'}</p>
        <ul>
          <li>{english ? 'Featuring or reposting work on social media, blogs or in the media' : 'SNS・ブログ・メディアでの紹介や転載'}</li>
          <li>{english ? 'Using work in lessons, teaching materials, corporate training or paid courses' : '授業・教材・企業研修・有料講座での素材利用'}</li>
          <li>{english ? 'Translating work or introducing it to audiences abroad' : '作品の翻訳や海外での紹介'}</li>
        </ul>
        <p>{english
          ? 'On note, only our own writing and original material are covered. Manga excerpts and other third-party material are excluded.'
          : 'note記事はスタジオ独自の文章・素材に限ります。漫画など第三者の作品からの引用は対象外です。'}</p>
        <p>{english
          ? 'Paid products are excluded. If a work also appears in a paid product, you can still use its freely published version.'
          : '有料商品は対象外です。商品に収録された作品も、無料公開版は引き続き使えます。'}</p>
        {exceptions.length > 0 && (
          <>
            <p>{english ? 'Other exceptions to free use' : 'このほか、無料利用の対象外となる作品'}</p>
            <ul>
              {exceptions.map(work => (
                <li key={work.href}>
                  <a href={work.href}>{english ? work.english : work.japanese}</a>
                </li>
              ))}
            </ul>
          </>
        )}

        <h3>{english ? 'Credit' : '出典について'}</h3>
        <p>{english
          ? 'Please credit “Studio Jinrui (studiojinrui.com)” wherever and however you like. If you translate a work, please say so.'
          : '「スタジオジンルイ（studiojinrui.com）」と添えてください。位置や形式は自由です。翻訳した場合は、その旨もお書きください。'}</p>

        <h3>{english ? 'When to get in touch' : '個別にご相談いただきたいこと'}</h3>
        <ul>
          <li>{english ? 'Turning a work into a product, reselling it or publishing the work itself' : '作品そのものの商品化・再販売・出版'}</li>
          <li>{english ? 'Redistributing or selling a collection of works' : '作品集としての再配布・販売'}</li>
          <li>{english ? 'Integrating a collection into a business system or seeking exclusive use' : '作品群の事業用システムへの組み込み・独占利用'}</li>
          <li>{english ? 'Interviews, appearances, collaborations or commissions' : '取材・出演・コラボレーション・制作依頼'}</li>
        </ul>
        <p>{english ? 'Tell us which work you have in mind and how you’d like to use it.' : '作品名やURL、使い方をお聞かせください。'}</p>
        <a className="button-outline" href={workInquiry(subject)}>
          {english ? 'Email us about using our work' : 'メールで相談する'}
        </a>
        <p>{workEmail}</p>

        <h3>{english ? 'Please note' : '注意事項'}</h3>
        <p>{english
          ? 'An inquiry alone doesn’t grant permission or create an agreement. We can’t promise a reply or take on every project.'
          : 'ご相談だけで利用許諾や契約は成立しません。返信やご依頼の引き受けはお約束できません。'}</p>
        <p>{english
          ? 'We can’t guarantee that every work is free of third-party rights. Please don’t claim authorship or imply an official partnership where none exists.'
          : '第三者の権利に関わる問題が一切ないことは保証できません。作者を偽ったり、公式提携を装ったりする利用はお断りします。'}</p>
        <p>{english ? 'We generally don’t offer personal life advice or counseling.' : '個人的な人生相談やカウンセリングは、原則としてお受けしていません。'}</p>
      </div>
    </details>
  );
}
