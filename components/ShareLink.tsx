'use client';

import { useEffect, useRef, useState, type MouseEvent } from 'react';
import styles from './ShareLink.module.css';

type Props = { href: string; title: string; label: string; card?: boolean };

export default function ShareLink({ href, title, label, card }: Props) {
  const [message, setMessage] = useState('');
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  async function copy(event: MouseEvent<HTMLAnchorElement>) {
    if (event.button !== 0 || event.ctrlKey || event.metaKey || event.altKey || event.shiftKey) return;
    if (!navigator.clipboard?.writeText) return;

    event.preventDefault();
    const { origin, pathname } = window.location;
    const url = new URL(href, origin + pathname);
    try {
      await navigator.clipboard.writeText(url.href);
      setMessage(card ? 'リンクをコピーしました' : 'コピーしました');
    } catch {
      // Permission can be denied even when the Clipboard API exists.
      if (url.hash && window.location.pathname === pathname) window.location.hash = url.hash;
      setMessage('リンクを長押し');
    }
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setMessage(''), 1800);
  }

  return (
    <a href={href} className={card ? styles.cardShare : styles.link} onClick={copy}
      aria-label={`${card ? '共有・' : ''}「${title}」のリンクをコピー`}>
      <span aria-hidden="true" className={!card && message ? styles.hidden : undefined}>{label}</span>
      <span className={styles.status} role="status">{message}</span>
    </a>
  );
}
