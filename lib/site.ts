import { guideCopy, analyticsCopy } from './englishPages';
import type { Metadata } from 'next';
import og from '../.generated/og.json';
import origin from './siteOrigin.json';
import { booksPath, cardsPath } from './workPaths';

export const siteName = 'スタジオジンルイ';
export const siteUrl = origin.siteUrl;
export const isProduction = process.env.VERCEL_ENV === 'production';
export const siteDescription = '人間として生きる上での地図';

export const pages = {
  home: {
    path: '/', title: '',
    description: `${siteDescription}。記事、カード、図鑑・雑誌を通して、人間や人生を切り取ります。`,
  },
  cards: {
    path: cardsPath, title: 'カード一覧',
    description: '人間や人生をイラストと短い文章で表現したカードを、言葉やタグで探せます。すべて無料です。',
  },
  daily: {
    path: '/gacha', title: '今日の一枚',
    description: '１日の意識をふんわり彩る。山札から引くか、広げて選ぶか。無料・ログイン不要で一日一枚引けます。',
  },
  articles: {
    path: '/content', title: '記事一覧',
    description: '人間や人生をめぐるnote記事をテーマ別に整理し並べています。キーワードやタグで探せます。',
  },
  books: {
    path: booksPath, title: '図鑑・雑誌',
    description: '人間を一つのテーマで切り取り、本の形式で並べています。',
  },
  guide: {
    path: '/guide', title: 'このサイトの歩き方',
    description: '記事、カード、図鑑・雑誌を通して、探す、知る、じぶんごとにする。スタジオジンルイの歩き方を紹介します。',
  },
  english: {
    path: '/en', title: 'Observations on human nature and life',
    description: 'Through words and illustrations, Studio Jinrui explores how we humans and our lives work.',
    english: true,
  },
  englishCards: {
    path: '/en/cards', title: 'Cards', description: 'Search by word or tag for works that catch your eye.', english: true,
  },
  englishDaily: {
    path: '/en/gacha', title: 'Card of the Day', description: 'One card a day, drawn from the deck or picked from the spread. Free, no sign-in needed.', english: true,
  },
  englishBooks: {
    path: '/en/encyclopedias', title: 'Field Guides', description: 'Selected entries in English from Studio Jinrui’s field guides.', english: true,
  },
  englishGuide: {
    path: '/en/guide', title: guideCopy[0].title, description: 'How to explore, understand, and see where you come in, through our articles, cards, field guides and magazines.', english: true,
  },
  englishSupport: {
    path: '/en/plans', title: 'Ways to Engage', description: 'How to enjoy our works, and how to share, teach with or translate them. Publishing and partnership inquiries welcome.', english: true,
  },
  support: {
    path: '/plans', title: '関わり方',
    description: '作品の楽しみ方と、紹介・転載・教材利用・翻訳などのご案内です。出版や提携のご相談もこちらから。',
  },
};

export const notices = {
  ja: {
    path: '/analytics', title: 'アクセス解析',
    description: 'スタジオジンルイが閲覧状況を集計する目的、送信する情報、計測を止める方法をご案内します。',
  },
  en: {
    path: '/en/analytics', title: analyticsCopy[0].title, description: analyticsCopy[0].paragraphs[0], english: true,
  },
};

export const languagePairs = [
  { ja: pages.home.path, en: pages.english.path },
  { ja: pages.cards.path, en: pages.englishCards.path },
  { ja: pages.daily.path, en: pages.englishDaily.path },
  { ja: pages.guide.path, en: pages.englishGuide.path },
  { ja: pages.support.path, en: pages.englishSupport.path },
  { ja: notices.ja.path, en: notices.en.path },
];

type PageInfo = { path: string; title: string; description: string; image?: string; english?: boolean; languages?: Record<string, string>; imageAlt?: string };

export function pageMetadata(page: PageInfo, index = true): Metadata {
  const brand = page.english ? 'Studio Jinrui' : siteName;
  const title = page.title ? page.title + (page.english ? ' | ' : '｜') + brand : brand;
  const { path, description, image } = page;
  const languages = page.languages ?? languagePairs.find(pair => pair.ja === path || pair.en === path);
  const file = (og.files as Record<string, string>)[image ?? 'studio'];
  if (!file) throw new Error(`Missing sharing image for ${image}`);
  const sharedImage = {
    url: `/og/${file}`,
    alt: page.imageAlt ?? (page.english ? 'Studio Jinrui’s handwritten logo beside a Japanese room' : image ? page.title : `${siteName}の手書きロゴと和室`),
    width: og.width,
    height: og.height,
    type: 'image/jpeg',
  };
  return {
    title,
    description,
    robots: { index: isProduction && index, follow: isProduction },
    alternates: index ? { canonical: path, languages } : undefined,
    openGraph: {
      siteName: brand, title, description, url: path, type: 'website', locale: page.english ? 'en' : 'ja_JP',
      images: [sharedImage],
    },
    twitter: { card: 'summary_large_image', title, description, images: [sharedImage] },
  };
}
