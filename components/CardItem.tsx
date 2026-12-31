'use client';

import stamp from './CardStamp.module.css';
import './NotoSans.css';

import Image from 'next/image';
import type { ImageProps } from 'next/image';

import type { DisplayCard } from '@/lib/cards';

type ImageDisplay = Pick<ImageProps, 'sizes' | 'loading' | 'fetchPriority' | 'onLoad' | 'onError'> & {
  unavailable?: boolean;
};

const silver = {
  nameBar: 'linear-gradient(#d4d5d2, #b5b8b6)',
  frame: '#969b99',
  shadow: 'rgb(75 80 79 / 18%)',
  surfaceTint: 'rgb(169 174 173 / 32%)',
};

function paletteFromTags(tags: string[] = []) {
  const Ts = tags.map(t => String(t).trim().toLowerCase());
  const has = (needle: string) => Ts.some(t => t.includes(needle));

  const isRed   = has('人間の傾向');       // 赤
  const isBlue  = has('人間・人生とは');   // 青
  const isGreen = has('よりよく生きる');   // 緑

  if (isRed) {
    return {
      frame: '#C86848',
      nameBar: 'linear-gradient(180deg,#E8A08A 0%, #B65A43 100%)',
      chip: '#F7E3DE',
      chipBorder: '#E4B7AA',
      shadow: 'rgba(182,90,67,0.35)',
      surfaceTint: 'rgba(230, 176, 160, 0.35)',
    };
  }
  if (isBlue) {
    return {
      frame: '#5C7EA6',
      nameBar: 'linear-gradient(180deg,#B0C7E2 0%, #5C7EA6 100%)',
      chip: '#E4EEF7',
      chipBorder: '#B8CCE2',
      shadow: 'rgba(92,126,166,0.35)',
      surfaceTint: 'rgba(146, 176, 210, 0.35)',
    };
  }
  if (isGreen) {
    return {
      frame: '#5E9A6C',
      nameBar: 'linear-gradient(180deg,#A9D7B3 0%, #5E9A6C 100%)',
      chip: '#E3F3E9',
      chipBorder: '#B6D9C1',
      shadow: 'rgba(94,154,108,0.35)',
      surfaceTint: 'rgba(120, 180, 140, 0.35)',
    };
  }
  return {
    frame: '#A09A92',
    nameBar: 'linear-gradient(180deg,#E6DED1 0%, #A09A92 100%)',
    chip: '#F1EEE8',
    chipBorder: '#D4CEC6',
    shadow: 'rgba(128,120,110,0.35)',
    surfaceTint: 'rgba(170, 160, 150, 0.35)',
  };
}

/* ノイズSVG */
const NOISE_SVG_DATAURI =
  "url(\"data:image/svg+xml;utf8,\
<svg xmlns='http://www.w3.org/2000/svg' width='8' height='8' viewBox='0 0 8 8'>\
<rect width='8' height='8' fill='rgba(0,0,0,0)'/>\
<circle cx='1' cy='1' r='0.5' fill='rgba(0,0,0,0.03)'/>\
<circle cx='4' cy='3' r='0.5' fill='rgba(0,0,0,0.03)'/>\
<circle cx='6' cy='6' r='0.5' fill='rgba(0,0,0,0.03)'/>\
</svg>\")";

export const englishLabels: Record<string, string> = {
  '人間の傾向': 'Human Tendencies',
  '人間・人生とは': 'Human Nature & Life',
  'よりよく生きる': 'Living Well',
  '専門職': 'For Helping Professionals',
};

export type Translation = { title: string; text: string; image: string; alt: string; caption?: string };

export default function CardItem({ card, imageDisplay, detail = false, translation }: {
  translation?: Translation;
  card: DisplayCard;
  imageDisplay?: ImageDisplay;
  detail?: boolean;
}) {
  const Heading = detail ? 'h1' : 'h2';
  const full = detail || Boolean(translation);
  const title = translation?.title || card.name || (card.message ? String(card.message).slice(0, 18) : 'カード');
  const desc = translation?.text || card.description || card.message || '';
  const tags = card.tags || [];
  const label = card.stampLabel;
  const color = label ? silver : paletteFromTags(tags);
  const displayLabel = (value: string) => translation ? englishLabels[value] ?? value : value;

  return (
    <article
      className="card"
      lang={translation ? 'en' : undefined}
      style={{
        borderRadius: 18,
        overflow: 'hidden',
        border: '8px solid transparent',
        boxShadow: `0 10px 26px ${color.shadow}`,
        background: [
          // 淡い色
          `linear-gradient(180deg, ${color.surfaceTint} 0%, rgba(255,255,255,0.8) 100%)`,
          // 白
          `linear-gradient(white, white)`,
          // シルバーの縁
          `linear-gradient(180deg, #E1E1E1 0%, #B8B8B8 40%, #999999 100%)`
        ].join(', '),
        backgroundOrigin: 'padding-box, padding-box, border-box',
        backgroundClip:   'padding-box, padding-box, border-box',
        display: 'grid',
        gridTemplateColumns: 'minmax(0, 1fr)',
        overflowWrap: 'anywhere',
        position: 'relative',
        ...(full && { aspectRatio: 'auto', gridTemplateRows: 'auto auto auto' }),
      }}
    >
      {/* ノイズ */}
      <div
        aria-hidden
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage: NOISE_SVG_DATAURI,
          backgroundSize: '8px 8px',
          opacity: 0.2,
          pointerEvents: 'none',
        }}
      />

      {/* 名前バー */}
      <div
        className={label ? stamp.titleBar : undefined}
        style={{
          background: `${color.nameBar}`,
          display: 'flex',
          alignItems: 'center',
          padding: full ? '12px' : '0 12px',
          borderBottom: `1px solid ${color.frame}`,
          position: 'relative',
          zIndex: 1,
        }}
      >
        <Heading
          style={{
            margin: 0,
            fontSize: translation ? '1.25rem' : 20,
            fontWeight: 900,
            letterSpacing: translation ? 0 : 2,
            ...(translation && { lineHeight: 1.5, textWrap: 'balance' }),
            color: '#5A3C0D',
            textShadow: '0 1.5px 0 rgba(255,255,255,0.45)',
            fontFamily: `'BIZ UDPGothic', 'Noto Sans JP', system-ui, sans-serif`,
            minWidth: 0,
          }}
          title={title}
        >
          {title}
        </Heading>
        {label && <span className={stamp.plate}>{displayLabel(label)}</span>}
      </div>

      {/* 画像枠 */}
      <div
        className="imgWrap"
        style={{
          position: 'relative',
          margin: 10,
          ...(full && { aspectRatio: '3 / 2', height: 'auto', maxHeight: 'none' }),
          border: '4px solid transparent',
          background: [
            `linear-gradient(180deg, ${color.surfaceTint} 0%, rgba(255,255,255,0.8) 100%)`,
            `linear-gradient(white, white)`,
            `linear-gradient(180deg, #E1E1E1 0%, #B8B8B8 40%, #999999 100%)`
          ].join(', '),
          backgroundOrigin: 'padding-box, padding-box, border-box',
          backgroundClip:   'padding-box, padding-box, border-box',
          overflow: 'hidden',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 1,
        }}
      >
        {imageDisplay?.unavailable ? (
          <span>{translation ? 'Image unavailable' : '画像を表示できません'}</span>
        ) : (
          <Image
            src={translation?.image ?? card.image}
            alt={translation?.alt ?? title}
            fill
            sizes={imageDisplay?.sizes ?? '(min-width: 960px) 352px, (min-width: 744px) calc(50vw - 128px), calc(100vw - 164px)'}
            style={{ objectFit: 'contain' }}
            priority={false}
            loading={imageDisplay?.loading}
            fetchPriority={imageDisplay?.fetchPriority}
            onLoad={imageDisplay?.onLoad}
            onError={imageDisplay?.onError}
          />
        )}
      </div>

      {/* タグ＋説明 */}
      <div
        className="bottom"
        style={{
          position: 'relative',
          zIndex: 2,
          margin: '0 0px 2px',
          padding: '12px',
          borderRadius: 12,
          background: 'linear-gradient(180deg, rgba(255,255,255,0.98), rgba(255,255,255,0.96))',
          border: '1px solid rgba(0,0,0,0.06)',
          boxShadow: '0 6px 14px rgba(0,0,0,0.06)',
          display: 'grid',
          gridTemplateRows: tags.length ? 'auto 1fr' : '1fr',
          gap: 4,
        }}
      >
        {tags.length > 0 && <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
          {tags.map((t) => (
            <span
              key={t}
              style={{
                fontSize: translation ? '0.75rem' : 12,
                border: '1px solid rgba(0,0,0,0.08)',
                background: '#fff',
                color: '#333',
                borderRadius: 999,
                padding: '2px 8px',
                boxShadow: '0 1px 0 rgba(0,0,0,0.04)',
              }}
            >
              {displayLabel(t)}
            </span>
          ))}
        </div>}

        {translation?.caption && (
          <p style={{ fontSize: '0.875rem', lineHeight: 1.55, margin: '0 0 4px', color: 'var(--text-secondary)' }}>
            {translation.caption}
          </p>
        )}
        <p
          className="desc"
          style={{
            margin: 0,
            fontSize: translation ? '0.9375rem' : 13.5,
            lineHeight: 1.55,
            color: '#1d1d1d',
            display: full ? 'block' : '-webkit-box',
            WebkitLineClamp: full ? undefined : 3,
            WebkitBoxOrient: 'vertical',
            overflow: 'hidden',
          }}
        >
          {desc}
        </p>
      </div>

      <style jsx>{`
        @media (min-width: 601px) {
          .card {
            aspect-ratio: 63 / 88;
            grid-template-rows: 12% minmax(0, 1fr) minmax(24%, auto);
          }
          .imgWrap {
            margin: 10px;
            height: 100%;
            max-height: calc(100% - 12px);
            box-sizing: border-box;
          }
          .imgWrap :global(img) {
            width: 100%;
            height: 100%;
            object-fit: contain;
          }
        }

        @media (max-width: 600px) {
          .card {
            aspect-ratio: auto;
            grid-template-rows: auto auto auto;
          }
          .imgWrap {
            margin: 8px;
            border-width: 1.5px;
            height: 44vw;
            max-height: 260px;
          }
          .imgWrap :global(img) {
            width: 100%;
            height: 100%;
            object-fit: contain;
          }
          .bottom {
            gap: 6px;
            padding: 10px 12px 14px;
            margin: 0 0 2px;
            border-radius: 0;
          }
          .desc {
            display: block;
            overflow: visible !important;
            -webkit-line-clamp: unset !important;
            line-clamp: unset !important;
            max-height: none !important;
            white-space: normal;
            font-size: 13px;
            line-height: 1.7;
          }
        }
      `}</style>
    </article>
  );
}
