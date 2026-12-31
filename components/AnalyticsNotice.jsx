export const heading = { fontSize: '1.125rem', margin: '2rem 0 0.5rem' };

export default function AnalyticsNotice({ title, children, contact }) {
  return (
    <article style={{ maxWidth: '40rem', margin: '0 auto', paddingBlock: '1rem', lineHeight: 1.9, overflowWrap: "anywhere" }}>
      <h1 style={{ fontSize: '1.5rem', margin: '0 0 1rem' }}>{title}</h1>
      {children}
      <p>
        {contact.before}<a href="https://note.com/hiracoh/message" rel="noreferrer"
          style={{ color: 'inherit', textUnderlineOffset: '0.2em' }}>{contact.label}</a>{contact.after}
      </p>
    </article>
  );
}
