import ContentReveal from '@/components/ContentReveal';
import Image from 'next/image';
import Link from 'next/link';
import encyclopedias from '@/data/encyclopedias.json';
import { Bodoni_Moda, Noto_Serif_JP } from 'next/font/google';

const magazineTitleFont = Bodoni_Moda({
  subsets: ['latin'],
  weight: ['600', '700'],
  display: 'swap',
});

const magazineCopyFont = Noto_Serif_JP({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  display: 'swap',
});

export default function EncyclopediasPage() {
  return (
    <ContentReveal as="main" kind="book"
      style={{
        maxWidth: 1200,
        margin: '0 auto',
        padding: '40px 24px 80px',
      }}
    >
      {/* ページ上部 */}
      <div
        style={{
          marginBottom: 40,
        }}
      >
        <h1
          style={{
            margin: 0,
            fontSize: 32,
            fontWeight: 700,
            letterSpacing: '0.08em',
          }}
        >
          図鑑
        </h1>

        <p
          style={{
            marginTop: 12,
            marginBottom: 0,
            fontSize: 14,
            lineHeight: 1.8,
            color: 'var(--muted)',
          }}
        >
          人間に現れるさまざまな姿を、ひとつの視点から眺めます。
        </p>
      </div>

      {/* 図鑑一覧 */}
     
<section
  style={{
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
    gap: 32,
    maxWidth: 904,
  }}
>

        {encyclopedias.map((book) => (
          <Link
            key={book.id}
            href={`/encyclopedias/${book.id}`}
            style={{
              color: 'inherit',
              textDecoration: 'none',
            }}
          >
            <article data-reveal-unit data-reveal-initial="">
              {/* 本の表紙 */}
{book.type === 'magazine' ? (
  <div
    style={{
      position: 'relative',
      width: '100%',
      aspectRatio: '3 / 4',
      overflow: 'hidden',
      background: '#E5E1DB',
      boxShadow: '5px 10px 22px rgba(45,30,20,0.22)',
    }}
  >
    {/* 雑誌タイトル：背面 */}
    <div
      style={{
        position: 'absolute',
        top: '4%',
        left: 0,
        width: '100%',
        textAlign: 'center',
        fontSize: 'clamp(40px, 5vw, 74px)',
fontFamily: magazineTitleFont.style.fontFamily,
fontWeight: 700,
letterSpacing: '-0.075em',
lineHeight: 1,
        color: '#28231f',
        zIndex: 1,
      }}
    >
      {book.cover.title}
    </div>

    {/* モデル：タイトルより前面 */}
    <div
      style={{
        position: 'absolute',
        top: '3%',
        left: '-10%',
        width: '120%',
        height: '105%',
        zIndex: 2,
      }}
    >
      <Image
        src={book.cover.image}
        alt=""
        fill
        sizes="(max-width: 600px) 90vw, 360px"
        style={{
          objectFit: 'contain',
        }}
      />
    </div>

    {/* キャッチコピー：モデルより前面 */}
    <div
      style={{
        position: 'absolute',
        bottom: '9%',
        left: '5%',
        width: '90%',
        zIndex: 3,
        textAlign: 'center',
        color: '#fff',
        textShadow: '0 2px 8px rgba(0,0,0,0.65)',
      }}
    >
      <div
  style={{
    fontFamily: magazineCopyFont.style.fontFamily,
    fontSize: 13,
    fontWeight: 500,
    lineHeight: 1.5,
    letterSpacing: '0.04em',
  }}
>
  {book.cover.lead}
</div>

      <div
  style={{
    marginTop: 4,
    fontFamily: magazineCopyFont.style.fontFamily,
    fontSize: 'clamp(24px, 3vw, 38px)',
    fontWeight: 600,
    lineHeight: 1.35,
    letterSpacing: '0.04em',
  }}
>
  {book.cover.subtitle}
</div>
    </div>

    <div
      style={{
        position: 'absolute',
        bottom: 10,
        right: 12,
        zIndex: 4,
        fontSize: 9,
        letterSpacing: '0.15em',
        color: '#fff',
        textShadow: '0 1px 4px rgba(0,0,0,0.5)',
      }}
    >
      WATASHI HERTZ
    </div>
  </div>
) : (
<div
  style={{
    aspectRatio: '3 / 4',
                  borderRadius: '4px 12px 12px 4px',
                  border: '1px solid #2E1B12',
                 background: `
  radial-gradient(
    circle at 18% 22%,
    rgba(255,255,255,0.08) 0 1px,
    transparent 2px
  ),
  radial-gradient(
    circle at 67% 38%,
    rgba(0,0,0,0.10) 0 1.2px,
    transparent 2.4px
  ),
  radial-gradient(
    circle at 42% 74%,
    rgba(255,255,255,0.045) 0 1.5px,
    transparent 3px
  ),
  repeating-linear-gradient(
    12deg,
    rgba(255,255,255,0.025) 0 1px,
    rgba(0,0,0,0.018) 1px 2px,
    transparent 2px 7px
  ),
  radial-gradient(
    ellipse at 45% 40%,
    rgba(255,255,255,0.10) 0%,
    rgba(255,255,255,0.025) 35%,
    rgba(0,0,0,0.08) 72%,
    rgba(0,0,0,0.20) 100%
  ),
  linear-gradient(
  135deg,
  #80563A 0%,
  #62402A 55%,
  #42291C 100%
)
`,
                  boxShadow:
  'inset 0 0 18px rgba(20,10,5,0.28), inset 2px 2px 3px rgba(255,230,190,0.08), 5px 10px 22px rgba(45,30,20,0.22)',
                  padding: 24,
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'center',
                  alignItems: 'center',
                  textAlign: 'center',
                  position: 'relative',
                  overflow: 'hidden',
                }}
              >
  {/* 紙の厚み：右端 */}
  <div
    style={{
      position: 'absolute',
      top: 8,
      right: 0,
      bottom: 8,
      width: 3,
      background:
        'repeating-linear-gradient(0deg, #d8c49f 0 1px, #bda681 1px 2px, #e1cfaa 2px 4px)',
      boxShadow: 'inset 1px 0 2px rgba(55,30,15,0.35)',
      opacity: 0.7,
      zIndex: 0,
    }}
  />

  {/* 紙の厚み：下端 */}
  <div
    style={{
      position: 'absolute',
      left: 18,
      right: 8,
      bottom: 0,
      height: 3,
      background:
        'repeating-linear-gradient(90deg, #d8c49f 0 1px, #bda681 1px 2px, #e1cfaa 2px 4px)',
      boxShadow: 'inset 0 1px 2px rgba(55,30,15,0.35)',
      opacity: 0.7,
      zIndex: 0,
    }}
  />

               {/* 本の背 */}
<div
  style={{
    position: 'absolute',
    left: 0,
    top: 0,
    bottom: 0,
    width: 22,
    background:
      'linear-gradient(90deg, rgba(25,12,7,0.42) 0%, rgba(45,24,14,0.28) 55%, rgba(255,220,180,0.08) 100%)',
    boxShadow:
      'inset -2px 0 3px rgba(20,10,5,0.28), 2px 0 3px rgba(255,220,180,0.05)',
  }}
/>

               <h2
  style={{
    margin: 0,
    fontSize: 28,
    lineHeight: 1.45,
    letterSpacing: '0.11em',
    fontFamily: "'Yuji Syuku', serif",
    fontWeight: 400,
    color: '#5A3824',
textShadow:
  '-1px -1px 1px rgba(20,10,5,0.85), 1px 1px 1px rgba(255,210,160,0.20)',
WebkitTextStroke: '0.3px rgba(35,18,10,0.35)',
  }}
>
  {book.title}
</h2>

<div
  style={{
    marginTop: 4,
    fontSize: 15,
    letterSpacing: '0.12em',
    color: '#5A3824',
textShadow:
  '-0.6px -0.6px 0.8px rgba(20,10,5,0.65), 0.6px 0.6px 0.8px rgba(255,210,160,0.14)',
WebkitTextStroke: '0.1px rgba(35,18,10,0.25)',
  }}
>
  ─ {book.cover.subtitle} ─
</div>
<div
  style={{
    position: 'relative',
    width: 230,
    height: 230,
    margin: '20px 0 20px',
  }}
>
  <Image
    src={book.cover.image}
    alt=""
    fill
    sizes="230px"
    style={{
  objectFit: 'contain',
  opacity: 0.88,
filter: 'sepia(0.45) saturate(1.25) brightness(1.05) contrast(1.08)',
}}
  />
</div>

<div
  style={{
    fontSize: 11,
    letterSpacing: '0.22em',
    color: '#5A3824',
textShadow:
  '-1px -1px 1px rgba(20,10,5,0.85), 1px 1px 1px rgba(255,210,160,0.20)',
WebkitTextStroke: '0.3px rgba(35,18,10,0.35)',
  }}
>
  WATASHI HERTZ
</div>
              </div>
              )}
            </article>
          </Link>
        ))}
      </section>
    </ContentReveal>
  );
}
