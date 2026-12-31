import AnalyticsNotice, { heading } from '@/components/AnalyticsNotice';
import { analyticsCopy } from '@/lib/englishPages';
import { pageMetadata, notices } from '@/lib/site';

export const metadata = pageMetadata(notices.en);

export default function AnalyticsPage() {
  const contact = analyticsCopy.at(-1).paragraphs.at(-1);
  const label = 'inquiry form on note';
  const [before, after] = contact.split(label);
  return (
    <AnalyticsNotice title={notices.en.title} contact={{ before, label, after }}>
      {analyticsCopy.map(({ title, paragraphs }, index) => (
        <section key={title}>
          {index > 0 && <h2 style={heading}>{title}</h2>}
          {paragraphs.filter(text => text !== contact).map(text => <p key={text}>{text}</p>)}
        </section>
      ))}
    </AnalyticsNotice>
  );
}
