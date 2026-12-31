import GuideBody, { GuideHeading } from '@/components/GuideBody';
import { guideCopy } from '@/lib/englishPages';
import { pageMetadata, pages } from '@/lib/site';

export const metadata = pageMetadata(pages.englishGuide);

const illustrations = ['/sagasu.webp', '/shiru.webp', '/jibungoto.webp', '/chizu.webp'];

export default function GuidePage() {
  return (
    <GuideBody title={guideCopy[0].title}>
      {guideCopy.map(({ title, paragraphs }, index) => (
        <section key={title}>
          {index > 0 && <GuideHeading image={illustrations[index - 1]}>{title}</GuideHeading>}
          {paragraphs.map(text => (
            <p key={text} style={text === 'And so you go on becoming yourself.' ? { marginBottom: 48 } : undefined}>
              {text}
            </p>
          ))}
        </section>
      ))}
    </GuideBody>
  );
}
