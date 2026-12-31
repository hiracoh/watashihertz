import ReuseScope from './ReuseScope';

export const workLinkStyle = { color: 'var(--ink)', textUnderlineOffset: '0.2em' };

export default function PlansBody({ title, intro, heading, english, children }) {
  return (
    <section>
      <h1 style={{ fontSize: '1.5rem', marginTop: '0.5rem' }}>{title}</h1>
      <p>{intro}</p>

      <div className="card">
        <h2 style={{ fontSize: '1.2rem', marginTop: 0 }}>{heading}</h2>
        <ul style={{ paddingLeft: '1.4rem', lineHeight: 1.9, marginBottom: 0 }}>
          {children}
        </ul>
      </div>
      <ReuseScope english={english} />
    </section>
  );
}
