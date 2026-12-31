'use client';

import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import type { AnimationEvent, CSSProperties, MouseEvent, SyntheticEvent } from 'react';
import type { DisplayCard } from '@/lib/cards';
import { cardPath, englishWorkPath } from '@/lib/workPaths';
import { dailySubtitle } from '@/lib/englishPages';
import CardItem, { englishLabels, type Translation } from '@/components/CardItem';
import MenuLink from '@/components/MenuLink';
import styles from './page.module.css';

const REVEAL_MARGIN = 96;
const IMAGE_WAIT_MS = 800;
const seenCards = new Set<string>();
const decodingImages = new WeakSet<HTMLImageElement>();

function finishImage(img: HTMLImageElement, fadeLate = false) {
  const tile = img.closest<HTMLElement>('[data-image="pending"]');
  if (!tile) return;

  if (tile.dataset.reveal === 'waiting') {
    delete tile.dataset.image;
    tile.dataset.reveal = 'ready';
  } else if (fadeLate) {
    tile.dataset.image = 'late';
  } else {
    delete tile.dataset.image;
  }
}

function decodeImage(img: HTMLImageElement) {
  if (!img.closest('[data-image="pending"]') || decodingImages.has(img)) return;

  const src = img.currentSrc;
  decodingImages.add(img);
  const done = () => {
    decodingImages.delete(img);
    if (!img.isConnected) return;
    if (img.currentSrc === src) finishImage(img);
    else if (img.complete && img.naturalWidth > 0) decodeImage(img);
  };

  if (img.decode) void img.decode().then(done, done);
  else done();
}

function imageLoaded(event: SyntheticEvent<HTMLElement>) {
  const img = event.target;
  if (!(img instanceof HTMLImageElement)) return;
  if (img.closest('[data-reveal="waiting"]')) decodeImage(img);
  else finishImage(img, true);
}

function imageFailed(event: SyntheticEvent<HTMLElement>) {
  if (event.target instanceof HTMLImageElement) finishImage(event.target);
}

function startFallback(event: AnimationEvent<HTMLElement>) {
  const tile = event.target;
  if (tile instanceof HTMLElement && tile.dataset.reveal === 'waiting') {
    // The text fade continues if the image arrives while the fallback is playing.
    tile.dataset.reveal = 'fallback';
  }
}

function finishReveal(event: AnimationEvent<HTMLElement>) {
  const target = event.target;
  if (target instanceof HTMLImageElement) {
    const tile = target.closest<HTMLElement>('[data-image="late"]');
    if (tile) delete tile.dataset.image;
  } else if (target instanceof HTMLElement) {
    delete target.dataset.reveal;
  }
}

function prepareTile(tile: HTMLElement, wait: number) {
  const img = tile.querySelector('img');
  if (!img || (img.complete && !img.naturalWidth)) {
    if (wait) tile.dataset.reveal = 'ready';
    return;
  }

  if (wait) {
    if (wait !== IMAGE_WAIT_MS) tile.style.setProperty('--card-image-wait', `${wait}ms`);
    tile.dataset.reveal = 'waiting';
  } else if (img.complete) {
    return;
  }

  tile.dataset.image = 'pending';
  if (img.complete) decodeImage(img);
}

export default function CardList({ cards, translations }: {
  cards: DisplayCard[];
  translations?: Record<string, Translation>;
}) {
  const english = Boolean(translations);
  const [q, setQ] = useState('');
  const grid = useRef<HTMLElement>(null);
  const observer = useRef<IntersectionObserver | undefined>(undefined);
  const searched = useRef(false);

  // A normal link lets the browser restore the list from its back/forward cache.
  // On a fresh history load, restore the filtered grid before restoring its position.
  const restoreY = useRef<number | null>(null);
  useLayoutEffect(() => {
    const state = window.history.state?.cardList;
    if (typeof state?.query !== 'string' || !Number.isFinite(state.y)) return;
    restoreY.current = state.y;
    if (state.query) changeQuery(state.query);
  }, []);

  useLayoutEffect(() => {
    if (restoreY.current === null || q !== window.history.state?.cardList?.query) return;
    window.scrollTo(0, restoreY.current);
    restoreY.current = null;
  }, [q]);

  function openCard(event: MouseEvent<HTMLAnchorElement>) {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const selection = window.getSelection();
    if (event.detail && selection && !selection.isCollapsed &&
        selection.containsNode(event.currentTarget, true)) {
      event.preventDefault();
      return;
    }
    window.history.replaceState({
      ...window.history.state,
      cardList: { query: q, y: window.scrollY },
    }, '');
  }

  useEffect(() => {
    const list = grid.current;
    if (!list) return;
    if (searched.current || !window.IntersectionObserver ||
        window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      list.dataset.revealStarted = '';
      return;
    }

    const revealObserver = new IntersectionObserver(entries => {
      if (searched.current) return;

      // Keep the initial wait budget tied to the first paint, including hydration time.
      const starting = list.dataset.revealStarted === undefined;
      const elapsed = starting ? list.getAnimations?.()[0]?.currentTime : null;
      const initialWait = typeof elapsed === 'number' ? Math.max(0, IMAGE_WAIT_MS - elapsed) : 0;
      for (const entry of entries) {
        if (!entry.isIntersecting || !(entry.target instanceof HTMLElement)) continue;
        const tile = entry.target;
        revealObserver.unobserve(tile);
        const id = tile.dataset.cardId;
        if (!id || seenCards.has(id)) continue;
        seenCards.add(id);

        const belowViewport = entry.rootBounds &&
          entry.boundingClientRect.top >= entry.rootBounds.bottom - REVEAL_MARGIN;
        prepareTile(tile, belowViewport ? IMAGE_WAIT_MS : initialWait);
      }
      if (starting) list.dataset.revealStarted = '';
    }, { rootMargin: `0px 0px ${REVEAL_MARGIN}px 0px` });

    observer.current = revealObserver;
    list.querySelectorAll<HTMLElement>('[data-card-id]').forEach(tile => revealObserver.observe(tile));

    return () => {
      revealObserver.disconnect();
      observer.current = undefined;
    };
  }, []);

  const visible = useMemo(() => {
    const needle = q.trim().toLowerCase();
    if (!needle) return cards;
    return cards.filter((c) => {
      const translation = translations?.[c.id];
      if (translation) {
        const fields = [translation.title, translation.text, translation.caption,
          ...(c.tags ?? []).map(tag => englishLabels[tag] ?? tag)];
        return fields.join(' ').toLowerCase().includes(needle);
      }
      const hay = [
        c.name ?? '',
        c.description ?? c.message ?? '',
        ...(c.tags ?? [])
      ].join(' ').toLowerCase();
      return hay.includes(needle);
    });
  }, [q, cards, translations]);

  function changeQuery(next: string) {
    if (!searched.current) {
      searched.current = true;
      observer.current?.disconnect();
      if (grid.current) {
        grid.current.dataset.revealStarted = '';
        grid.current.querySelectorAll<HTMLElement>('[data-reveal], [data-image]').forEach(tile => {
          delete tile.dataset.reveal;
          delete tile.dataset.image;
        });
      }
    }
    setQ(next);
  }

  return (
    <div style={{ padding: 24, maxWidth: 1200, margin: '0 auto' }}>
      <h1 className="visually-hidden">{english ? 'Cards' : 'カード一覧'}</h1>
      <MenuLink href={english ? '/en/gacha' : '/gacha'} className={styles.todayCardLink}>
        <span className={styles.todayCardBack} aria-hidden="true" />
        <span className={styles.todayCardCopy}>
          <strong>{english ? 'Card of the Day' : '今日の一枚'}</strong>
          <span>{english ? dailySubtitle : '１日の意識をふんわり彩る'}</span>
        </span>
      </MenuLink>
      <div style={{ marginBottom: 16 }}>
        <input
          aria-label={english ? 'Search by word or tag' : 'カードをタグ・メッセージで検索'}
          value={q}
          onChange={(e) => changeQuery(e.target.value)}
          placeholder={english ? 'Search by word or tag' : 'タグ・メッセージで検索'}
          style={{
            width: '100%',
            border: '1px solid var(--line)',
            borderRadius: 8,
            padding: '10px 12px',
            fontSize: 14,
          }}
        />
      </div>

      {english && !visible.length && <p role="status">No matching cards.</p>}
      <section
        ref={grid}
        className={styles.grid}
        style={{ '--card-image-wait': `${IMAGE_WAIT_MS}ms` } as CSSProperties}
        onLoadCapture={imageLoaded}
        onErrorCapture={imageFailed}
        onAnimationStart={startFallback}
        onAnimationEnd={finishReveal}
      >
        {visible.map((c, index) => (
          <a key={c.id} className={styles.tile} data-card-id={c.id}
            href={english ? englishWorkPath(c.id) : cardPath(c.id)} draggable={false} onClick={openCard}>
            <CardItem card={c} translation={translations?.[c.id]} imageDisplay={index === 0 ? { loading: 'eager', fetchPriority: 'high' } : undefined} />
          </a>
        ))}
      </section>
    </div>
  );
}
