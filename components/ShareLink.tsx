'use client';

import { useEffect, useRef, useState, type MouseEvent } from 'react';
import styles from './ShareLink.module.css';

type Props = { href: string; title: string; english?: boolean };

export default function ShareLink({ href, title, english = false }: Props) {
  const [message, setMessage] = useState('');
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  async function copy(event: MouseEvent<HTMLAnchorElement>) {
    if (event.button !== 0 || event.ctrlKey || event.metaKey || event.altKey || event.shiftKey) return;
    if (!navigator.clipboard?.writeText) return;

    event.preventDefault();
    try {
      await navigator.clipboard.writeText(href);
      setMessage(english ? 'Link copied' : 'リンクをコピーしました');
    } catch {
      // Permission can be denied even when the Clipboard API exists.
      setMessage(english ? 'Couldn’t copy. Press and hold the link.' : 'リンクを長押し');
    }
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setMessage(''), 1800);
  }

  return (
    <a href={href} className={styles.cardShare} onClick={copy}
      aria-label={english ? `Share “${title}”: copy link` : `共有・「${title}」のリンクをコピー`}>
      <span aria-hidden="true">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none"
          stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
          <path d="M10 13.5a4.5 4.5 0 0 0 6.4 0l4-4a4.5 4.5 0 0 0-6.4-6.4l-2 2" />
          <path d="M14 10.5a4.5 4.5 0 0 0-6.4 0l-4 4A4.5 4.5 0 0 0 10 21l2-2" />
        </svg>
        {english ? 'Share' : '共有'}
      </span>
      <span className={styles.status} role="status">{message}</span>
    </a>
  );
}
