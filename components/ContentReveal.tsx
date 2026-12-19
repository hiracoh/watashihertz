'use client';

import { useEffect, useRef } from 'react';
import type { ComponentPropsWithoutRef, CSSProperties } from 'react';
import styles from './ContentReveal.module.css';

const budgets = { article: 420, book: 540, spread: 320 };
type Props = ComponentPropsWithoutRef<'div'> & {
  as?: 'div' | 'section' | 'main';
  kind: keyof typeof budgets;
};

export default function ContentReveal({ as: Root = 'div', kind, ...props }: Props) {
  const root = useRef<HTMLElement | null>(null);
  const budget = budgets[kind];

  useEffect(() => {
    const container = root.current;
    if (!container || !window.IntersectionObserver ||
        window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const pending = new Map<HTMLElement, () => void>();
    let firstObservation = true;
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting || !(entry.target instanceof HTMLElement)) continue;
        const unit = entry.target;
        observer.unobserve(unit);

        const initial = unit.hasAttribute('data-reveal-initial');
        if (kind === 'spread' && !initial) {
          // Preserve content already on screen when the page hydrates or restores scroll.
          if (!firstObservation || entry.boundingClientRect.top >= window.innerHeight) {
            unit.dataset.unitState = 'entered';
          }
          continue;
        }

        const onScreen = entry.boundingClientRect.top < window.innerHeight;
        // Never hide an item that has already become visible during hydration.
        const alreadyVisible = onScreen && getComputedStyle(unit).opacity !== '0';
        if (alreadyVisible && kind !== 'book') continue;
        if (!alreadyVisible && (!initial || !onScreen)) unit.dataset.unitState = 'waiting';

        const images = Array.from(unit.querySelectorAll('img'));
        const pendingMarks = kind === 'book' ? images.filter(img => !img.complete) : [];
        for (const image of pendingMarks) image.dataset.bookMark = 'pending';
        const remove = () => {
          window.clearTimeout(timeout);
          unit.removeEventListener('load', check, true);
          unit.removeEventListener('error', check, true);
          pending.delete(unit);
        };
        const fonts = kind === 'book' && document.fonts?.status === 'loading'
          ? document.fonts.ready : undefined;
        let settling = false;
        function check() {
          if (settling || !pending.has(unit) || images.some(img => !img.complete)) return;
          settling = true;
          const decodes = images.map(img => img.naturalWidth && img.decode?.());
          void Promise.allSettled([...decodes, fonts]).then(() => {
            if (!pending.has(unit)) return;
            remove();
            const revealTogether = !alreadyVisible && getComputedStyle(unit).opacity === '0';
            for (const image of pendingMarks) {
              if (image.naturalWidth && !revealTogether) image.dataset.bookMark = 'late';
              else delete image.dataset.bookMark;
            }
            // Keep the fallback fade running if the book is already being shown.
            if (revealTogether) unit.dataset.unitState = 'ready';
          });
        }
        // Books track a late mark separately, without extending the whole-cover wait.
        const timeout = window.setTimeout(() => {
          remove();
          for (const image of pendingMarks) delete image.dataset.bookMark;
        }, kind === 'book' ? 8000 : budget);
        pending.set(unit, remove);
        unit.addEventListener('load', check, true);
        unit.addEventListener('error', check, true);
        check();
      }
      firstObservation = false;
    }, { rootMargin: kind === 'spread' ? '0px' : '0px 0px 96px 0px' });

    container.querySelectorAll('[data-reveal-unit]').forEach(unit => observer.observe(unit));
    return () => {
      observer.disconnect();
      pending.forEach(remove => remove());
      container.querySelectorAll<HTMLElement>('[data-book-mark]').forEach(image => {
        delete image.dataset.bookMark;
      });
    };
  }, [budget, kind]);

  return <Root {...props} ref={element => { root.current = element; }}
    data-content-reveal={kind} className={[styles.scope, props.className].filter(Boolean).join(' ')}
    style={{ ...props.style, '--unit-wait': `${budget}ms` } as CSSProperties} />;
}
