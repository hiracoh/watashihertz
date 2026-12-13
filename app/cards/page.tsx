'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import type { AnimationEvent, SyntheticEvent } from 'react';
import cards from '@/data/cards.json';
import { isPaid } from '@/lib/plan';
import CardItem from '@/components/CardItem';
import styles from './page.module.css';

const REVEAL_MARGIN = 96;
const seenCards = new Set<string>();

function revealWhenImageSettles(event: SyntheticEvent<HTMLElement>) {
  if (!(event.target instanceof HTMLImageElement)) return;

  const tile = event.target.closest<HTMLElement>('[data-reveal="waiting"]');
  if (tile) tile.dataset.reveal = 'ready';
}

function startFallback(event: AnimationEvent<HTMLElement>) {
  const tile = event.target;
  if (tile instanceof HTMLElement && tile.dataset.reveal === 'waiting') {
    // Keep the same CSS animation running if the image arrives after the fallback starts.
    tile.dataset.reveal = 'fallback';
  }
}

function finishReveal(event: AnimationEvent<HTMLElement>) {
  const tile = event.target;
  if (tile instanceof HTMLElement) delete tile.dataset.reveal;
}

export default function CardsPage() {
  const paidCards = useMemo(() => (cards as any[]).filter(isPaid), []);
  const [q, setQ] = useState('');
  const grid = useRef<HTMLElement>(null);
  const observer = useRef<IntersectionObserver>();
  const searched = useRef(false);

  useEffect(() => {
    if (!grid.current || searched.current || !window.IntersectionObserver ||
        window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const revealObserver = new IntersectionObserver(entries => {
      if (searched.current) return;

      for (const entry of entries) {
        if (!entry.isIntersecting || !(entry.target instanceof HTMLElement)) continue;
        revealObserver.unobserve(entry.target);
        const tile = entry.target;
        const id = tile.dataset.cardId;
        if (!id || seenCards.has(id)) continue;
        seenCards.add(id);

        // The initial viewport keeps its server-rendered content visible.
        if (!entry.rootBounds || entry.boundingClientRect.top < entry.rootBounds.bottom - REVEAL_MARGIN) continue;

        const img = tile.querySelector('img');
        tile.dataset.reveal = img && !img.complete ? 'waiting' : 'ready';
      }
    }, { rootMargin: `0px 0px ${REVEAL_MARGIN}px 0px` });

    observer.current = revealObserver;
    grid.current.querySelectorAll<HTMLElement>('[data-card-id]').forEach(tile => {
      if (!seenCards.has(tile.dataset.cardId ?? '')) revealObserver.observe(tile);
    });

    return () => {
      revealObserver.disconnect();
      observer.current = undefined;
    };
  }, []);

  const visible = useMemo(() => {
    const needle = q.trim().toLowerCase();
    if (!needle) return paidCards;
    return paidCards.filter((c) => {
      const hay = [
        c.name ?? '',
        c.description ?? c.message ?? '',
        ...(c.tags ?? [])
      ].join(' ').toLowerCase();
      return hay.includes(needle);
    });
  }, [q, paidCards]);

  function changeQuery(next: string) {
    if (!searched.current) {
      searched.current = true;
      observer.current?.disconnect();
      grid.current?.querySelectorAll<HTMLElement>('[data-reveal]').forEach(tile => {
        delete tile.dataset.reveal;
      });
    }
    setQ(next);
  }

  return (
    <main style={{ padding: 24, maxWidth: 1200, margin: '0 auto' }}>
      <div style={{ marginBottom: 16 }}>
        <input
          value={q}
          onChange={(e) => changeQuery(e.target.value)}
          placeholder="タグ・メッセージで検索"
          style={{
            width: '100%',
            border: '1px solid var(--line)',
            borderRadius: 8,
            padding: '10px 12px',
            fontSize: 14,
          }}
        />
      </div>

      <section
        ref={grid}
        className={styles.grid}
        onLoadCapture={revealWhenImageSettles}
        onErrorCapture={revealWhenImageSettles}
        onAnimationStart={startFallback}
        onAnimationEnd={finishReveal}
      >
        {visible.map((c: any) => (
          <div key={c.id} className={styles.tile} data-card-id={c.id}>
            <CardItem card={c} />
          </div>
        ))}
      </section>
    </main>
  );
}
