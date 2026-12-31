'use client';

import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import type { CSSProperties } from 'react';
import { dailySubtitle } from '@/lib/englishPages';
import CardItem, { type Translation } from '@/components/CardItem';
import type { Card } from '@/lib/cards';
import styles from './page.module.css';

const DRAW_KEY = 'watashihertz:gacha:draw';
const DAY_MS = 24 * 60 * 60 * 1000;
const JST_OFFSET_MS = 9 * 60 * 60 * 1000;
const CARDS_PER_GROUP = 10;
const MOTION_TIMINGS = {
  shuffling: { collect: 250, collectStep: 13, mix: 470, deal: 300, dealStep: 27 },
  'changing-range': { collect: 155, collectStep: 6, mix: 0, deal: 210, dealStep: 14 },
} as const;
type DeckMotion = keyof typeof MOTION_TIMINGS;
const REVEAL_LIFT_MS = 440;
const REVEAL_HOLD_MS = 210;
const IMAGE_WAIT_MS = 1500;

type Entrance = { centerX: number; centerY: number; width: number; height: number };
type Session = { day: string; cardId: string | null; entrance?: Entrance };

function japanDay(now = Date.now()) {
  return new Date(now + JST_OFFSET_MS).toISOString().slice(0, 10);
}

function readDraw(day: string, key: string) {
  const stored = localStorage.getItem(key);
  if (!stored) return null;
  try {
    const draw = JSON.parse(stored);
    return draw?.day === day && typeof draw.cardId === 'string' ? draw.cardId : null;
  } catch {
    return null;
  }
}

function shuffle(ids: string[]) {
  const order = [...ids];
  const random = new Uint32Array(1);
  const range = 2 ** 32;

  for (let index = order.length - 1; index > 0; index--) {
    const count = index + 1;
    const limit = range - (range % count);
    // Rejection sampling avoids modulo bias when count does not divide the range.
    do {
      crypto.getRandomValues(random);
    } while (random[0] >= limit);
    const other = random[0] % count;
    [order[index], order[other]] = [order[other], order[index]];
  }
  return order;
}

function prefersReducedMotion() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

function Deck({ cardIds, onDraw, english }: {
  english: boolean;
  cardIds: string[];
  onDraw: (cardId: string, entrance: Entrance) => void;
}) {
  const [order, setOrder] = useState(() => shuffle(cardIds));
  const [group, setGroup] = useState(0);
  const [mode, setMode] = useState<'stack' | 'spread'>('stack');
  const [phase, setPhase] = useState<'ready' | DeckMotion | 'saving'>('ready');
  const [shuffleMessage, setShuffleMessage] = useState('');
  const busy = useRef(false);
  const timer = useRef<number | undefined>(undefined);
  const stack = useRef<HTMLDivElement>(null);
  const hand = useRef<HTMLDivElement>(null);
  const groupCount = Math.ceil(order.length / CARDS_PER_GROUP);
  const groupStart = (index: number) =>
    Math.min(index * CARDS_PER_GROUP, Math.max(0, order.length - CARDS_PER_GROUP));
  const start = groupStart(group);
  const end = Math.min(start + CARDS_PER_GROUP, order.length);
  const remaining = order.length - (end - start);
  const locked = phase !== 'ready';
  const spread = mode === 'spread';
  const staggerCount = end - start - 1;
  const motion = phase === 'shuffling' || phase === 'changing-range' ? phase : undefined;
  const timing = MOTION_TIMINGS[motion ?? 'shuffling'];

  useEffect(() => () => window.clearTimeout(timer.current), []);

  function playMotion(kind: DeckMotion) {
    const message = kind === 'shuffling' ? (english ? 'Deck shuffled.' : '山札をシャッフルしました。') : '';
    setShuffleMessage('');
    if (prefersReducedMotion()) {
      setShuffleMessage(message);
      return;
    }

    busy.current = true;
    const { collect, collectStep, mix, deal, dealStep } = MOTION_TIMINGS[kind];
    const collectEnd = spread ? collect + collectStep * staggerCount : 0;
    const dealStart = collectEnd + mix;
    const duration = dealStart + (spread ? deal + dealStep * staggerCount : 0);
    const pile = stack.current?.getBoundingClientRect();
    if (pile?.width && hand.current) {
      // Read the layout once before writing any offsets. CSS moves the cards from there.
      const slots = Array.from(hand.current.querySelectorAll('button'), button => ({
        button,
        rect: button.getBoundingClientRect(),
      }));
      slots.forEach(({ button, rect }, index) => {
        button.style.setProperty('--stack-x', `${pile.left + pile.width / 2 - rect.left - rect.width / 2}px`);
        button.style.setProperty('--stack-y', `${pile.top + pile.height / 2 - rect.top - rect.height / 2}px`);
        button.style.setProperty('--stack-scale', String(pile.width / rect.width));
        button.style.setProperty('--collect-delay', `${(staggerCount - index) * collectStep}ms`);
        button.style.setProperty('--deal-delay', `${dealStart + index * dealStep}ms`);
      });
    }
    setPhase(kind);
    timer.current = window.setTimeout(() => {
      busy.current = false;
      setPhase('ready');
      setShuffleMessage(message);
    }, duration);
  }

  function shuffleDeck() {
    if (busy.current) return;
    setOrder(shuffle(order));
    playMotion('shuffling');
  }

  function choose(position: number, button: HTMLButtonElement) {
    if (busy.current) return;
    const cardId = order[position];
    if (cardId === undefined) return;

    busy.current = true;
    setPhase('saving');
    const card = button.firstElementChild ?? button;
    const rect = card.getBoundingClientRect();
    onDraw(cardId, {
      centerX: window.scrollX + rect.left + rect.width / 2,
      centerY: window.scrollY + rect.top + rect.height / 2,
      width: rect.width,
      height: rect.height,
    });
  }

  function changeGroup(next: number) {
    if (busy.current || next === group || next < 0 || next >= groupCount) return;
    playMotion('changing-range');
    setGroup(next);
  }

  if (!order.length) return <p className={styles.notice}>{english ? 'Preparing cards…' : 'カードを準備中です。'}</p>;

  return (
    <>
      <div className={styles.toolbar}>
        <h2>{english ? 'Deck · ' : '山札 '}<span>{order.length}{english ? (order.length === 1 ? ' card' : ' cards') : '枚'}</span></h2>
        <button type="button" className={styles.control} onClick={shuffleDeck} aria-disabled={locked}>
          <span aria-hidden="true">⤨</span> {english ? 'Shuffle' : 'シャッフル'}
        </button>
      </div>
      <div className={styles.modes} role="group" aria-label={english ? 'How to draw' : 'カードの引き方'}>
        {([
          ['stack', english ? 'Draw from the deck' : '山札から引く'],
          ['spread', english ? 'Spread and choose' : '広げて選ぶ'],
        ] as const).map(([value, label]) => (
          <button
            key={value}
            type="button"
            className={styles.control}
            aria-pressed={mode === value}
            aria-disabled={locked}
            onClick={() => {
              if (busy.current) return;
              setShuffleMessage('');
              setMode(value);
            }}
          >{label}</button>
        ))}
      </div>
      <div
        className={`${styles.stage} ${styles.pickStage}`}
        data-spread={spread}
        data-motion={motion}
        style={{
          '--collect-duration': `${timing.collect}ms`,
          '--mix-duration': `${timing.mix}ms`,
          '--mix-delay': `${spread ? timing.collect + timing.collectStep * staggerCount : 0}ms`,
          '--deal-duration': `${timing.deal}ms`,
        } as CSSProperties}
      >
        <div className={styles.pile} data-empty={spread && remaining === 0}>
          <div ref={stack} className={styles.stack} data-single={order.length === 1}>
            {spread ? (
              <div className={styles.cardBack} aria-hidden="true" />
            ) : (
              <button
                type="button"
                className={styles.stackButton}
                aria-label={english ? 'Draw the top card' : '山札の一番上を引く'}
                aria-disabled={locked}
                onClick={event => choose(0, event.currentTarget)}
              ><span className={styles.cardBack} aria-hidden="true" /></button>
            )}
          </div>
          <span className={styles.pileLabel}>
            {spread
              ? (remaining > 0 ? (english ? `${remaining} left` : `残り ${remaining}枚`) : '')
              : (english ? 'Tap the deck to draw a card' : '山札を押して1枚引く')}
          </span>
        </div>
        {spread && (
          <div ref={hand} className={styles.hand} role="group" aria-label={english ? 'Spread cards' : '広げたカード'}>
            {order.slice(start, end).map((_, index) => {
              const position = start + index;
              return (
                <button
                  key={index}
                  type="button"
                  className={styles.cardSlot}
                  aria-label={english ? `Draw card ${position + 1}` : `${position + 1}番目のカードを引く`}
                  aria-disabled={locked}
                  onClick={event => choose(position, event.currentTarget)}
                >
                  <span className={styles.cardBack} aria-hidden="true" />
                </button>
              );
            })}
          </div>
        )}
      </div>
      {spread && groupCount > 1 && (
        <div className={styles.pager} role="group" aria-label={english ? 'Cards shown' : '山札の表示範囲'}>
          <button
            type="button"
            className={styles.control}
            onClick={() => changeGroup(group - 1)}
            aria-label={english ? 'Previous cards' : '前の範囲'}
            aria-disabled={locked || group === 0}
          >←</button>
          <label className={styles.range}>
            <span>{english ? 'Showing cards' : '表示する位置'}</span>
            <select value={group} onChange={event => changeGroup(Number(event.target.value))} aria-disabled={locked}>
              {Array.from({ length: groupCount }, (_, index) => (
                <option key={index} value={index}>
                  {groupStart(index) + 1}{english ? '–' : '〜'}{Math.min(groupStart(index) + CARDS_PER_GROUP, order.length)}{english ? '' : '番'}
                </option>
              ))}
            </select>
          </label>
          <button
            type="button"
            className={styles.control}
            onClick={() => changeGroup(group + 1)}
            aria-label={english ? 'Next cards' : '次の範囲'}
            aria-disabled={locked || group + 1 === groupCount}
          >→</button>
        </div>
      )}
      <p className={styles.srOnly} role="status">{shuffleMessage || (spread ? (english ? `Showing cards ${start + 1}–${end}` : `${start + 1}〜${end}番を表示中`) : '')}</p>
    </>
  );
}

function CardReveal({ card, entrance, translation }: { card: Card; entrance?: Entrance; translation?: Translation }) {
  const [imageState, setImageState] = useState<'loading' | 'ready' | 'unavailable'>('loading');
  const [animate] = useState(() => Boolean(entrance) && !prefersReducedMotion());
  const [pauseDone, setPauseDone] = useState(false);
  const [expiredWhile, setExpiredWhile] = useState<'downloading' | 'decoding' | null>(null);
  const result = useRef<HTMLDivElement>(null);
  const reveal = useRef<HTMLDivElement>(null);
  const turned = !animate || (pauseDone && (expiredWhile !== null || imageState !== 'loading'));

  useLayoutEffect(() => {
    const element = reveal.current;
    if (!element || !entrance || !animate) return;
    const rect = element.getBoundingClientRect();
    // Keep the takeoff aligned with the selected slot if the browser scrolls during the view change.
    element.style.setProperty('--pick-x', `${entrance.centerX - window.scrollX - rect.left - rect.width / 2}px`);
    element.style.setProperty('--pick-y', `${entrance.centerY - window.scrollY - rect.top - rect.height / 2}px`);
    element.style.setProperty('--pick-scale-x', String(entrance.width / rect.width));
    element.style.setProperty('--pick-scale-y', String(entrance.height / rect.height));
    element.style.setProperty('--lift-duration', `${REVEAL_LIFT_MS}ms`);
    element.dataset.lift = 'true';
    return () => { delete element.dataset.lift; };
  }, [animate, entrance]);

  useEffect(() => {
    const stage = result.current;
    if (!entrance || !stage) return;
    stage.focus({ preventScroll: true });

    function keepResultInView() {
      const element = reveal.current;
      if (!element) return;
      const headerBottom = document.querySelector('.site-header')?.getBoundingClientRect().bottom ?? 0;
      const bounds = element.getBoundingClientRect();
      const top = headerBottom + 12;
      const visibleHeight = Math.min(bounds.height, window.innerHeight - top);
      if (bounds.top < top || bounds.top + visibleHeight > window.innerHeight + 1) {
        window.scrollBy({ top: bounds.top - top, behavior: 'instant' });
      }
    }

    if (!animate) {
      keepResultInView();
      return;
    }
    const scroll = window.setTimeout(keepResultInView, REVEAL_LIFT_MS);
    const pause = window.setTimeout(() => setPauseDone(true), REVEAL_LIFT_MS + REVEAL_HOLD_MS);
    return () => {
      window.clearTimeout(scroll);
      window.clearTimeout(pause);
    };
  }, [animate, entrance]);

  useEffect(() => {
    if (!animate || imageState !== 'loading') return;
    const timeout = window.setTimeout(() => {
      const image = reveal.current?.querySelector('img');
      setExpiredWhile(image?.complete ? 'decoding' : 'downloading');
    }, IMAGE_WAIT_MS);
    return () => window.clearTimeout(timeout);
  }, [animate, imageState]);

  return (
    <>
      <div className={styles.stage} ref={result} tabIndex={-1} role="group" aria-label={translation ? 'Your card for today' : '抽選結果'}>
        <div ref={reveal} className={styles.reveal}>
          <div className={styles.turner} data-turned={turned} data-animate={animate}>
            <div className={`${styles.revealBack} ${styles.cardBack}`} aria-hidden="true" />
            <div className={styles.front} aria-hidden={!turned} inert={!turned}
              data-image-late={expiredWhile === 'downloading' && imageState === 'ready'}>
              <CardItem
                card={card}
                translation={translation}
                imageDisplay={{
                  sizes: '(max-width: 420px) calc(100vw - 100px), 292px',
                  loading: 'eager',
                  onLoad: () => setImageState(state => state === 'loading' ? 'ready' : state),
                  onError: () => setImageState('unavailable'),
                  unavailable: imageState === 'unavailable',
                }}
              />
            </div>
          </div>
        </div>
      </div>
      <p className={styles.resultNote} role="status">
        {turned ? (
          translation ? <><strong>Your card for today</strong><br /><span className={styles.srOnly}>{translation.title}. </span>You can revisit your card throughout the day.</>
            : <><span className={styles.srOnly}>{card.name}。</span>今日のカードは何度でも見返せます。</>
        ) : (translation ? 'Turning over your card…' : 'カードをめくっています…')}
      </p>
    </>
  );
}

// Only a saved draw that is now outside the deck needs the full registry.
function SavedCard({ id }: { id: string }) {
  const [card, setCard] = useState<Card | null>();
  useEffect(() => {
    let active = true;
    import('@/data/cards.json').then(
      ({ default: cards }) => {
        if (active) setCard(cards.find(card => card.id === id) ?? null);
      },
      () => { if (active) setCard(null); },
    );
    return () => { active = false; };
  }, [id]);

  if (card) return <CardReveal card={card} />;
  return <p className={styles.notice} role="status">
    {card === null ? '今日引いたカードを表示できません。明日またお試しください。' : '今日のカードを読み込んでいます…'}
  </p>;
}

export default function DailyCard({ cards, excludedIds, translations }: {
  cards: Card[];
  excludedIds: string[];
  translations?: Record<string, Translation>;
}) {
  const english = Boolean(translations);
  const drawKey = english ? DRAW_KEY + ':en' : DRAW_KEY;
  // A translated card that later became ineligible can still be revisited today.
  const eligibleIds = useMemo(() => cards.filter(card => !excludedIds.includes(card.id))
    .map(card => card.id), [cards, excludedIds]);
  const cardsById = useMemo(() => new Map(cards.map(card => [card.id, card])), [cards]);
  const [session, setSession] = useState<Session | 'storage-error' | null>(null);

  const showSession = useCallback((next: Session) => {
    setSession(current =>
      current && current !== 'storage-error' && current.day === next.day && current.cardId === next.cardId
        ? current : next,
    );
  }, []);

  useEffect(() => {
    let midnightTimer: number;

    function refresh() {
      window.clearTimeout(midnightTimer);
      const now = Date.now();
      const day = japanDay(now);
      try {
        showSession({ day, cardId: readDraw(day, drawKey) });
      } catch {
        setSession('storage-error');
      }
      const untilMidnight = DAY_MS - ((now + JST_OFFSET_MS) % DAY_MS);
      midnightTimer = window.setTimeout(refresh, untilMidnight);
    }

    function handleStorage(event: StorageEvent) {
      if (event.key === drawKey || event.key === null) refresh();
    }

    refresh();
    window.addEventListener('focus', refresh);
    window.addEventListener('pageshow', refresh);
    window.addEventListener('storage', handleStorage);
    document.addEventListener('visibilitychange', refresh);
    return () => {
      window.clearTimeout(midnightTimer);
      window.removeEventListener('focus', refresh);
      window.removeEventListener('pageshow', refresh);
      window.removeEventListener('storage', handleStorage);
      document.removeEventListener('visibilitychange', refresh);
    };
  }, [showSession, drawKey]);

  async function drawCard(expectedDay: string, cardId: string, entrance: Entrance) {
    function save() {
      const day = japanDay();
      const existing = readDraw(day, drawKey);
      if (existing !== null || day !== expectedDay) {
        showSession({ day, cardId: existing });
        return;
      }
      localStorage.setItem(drawKey, JSON.stringify({ day, cardId }));
      showSession({ day, cardId, entrance });
    }

    try {
      if (navigator.locks) {
        await navigator.locks.request(drawKey, save);
      } else {
        save();
      }
    } catch {
      setSession('storage-error');
    }
  }

  const currentDraw = session && session !== 'storage-error' ? session.cardId : null;
  const card = currentDraw !== null ? cardsById.get(currentDraw) : undefined;

  return (
    <section className={styles.page} aria-labelledby="gacha-title">
      <header className={styles.intro}>
        <h1 id="gacha-title">{english ? 'Card of the Day' : '今日の一枚'}</h1>
        <p>{english ? dailySubtitle : '１日の意識をふんわり彩る'}</p>
      </header>
      <div className={styles.table}>
        {session === null ? (
          <p className={styles.notice} role="status">{english ? 'Preparing the deck…' : '山札を準備しています…'}</p>
        ) : session === 'storage-error' ? (
          <p className={styles.notice} role="alert">{english ? 'We couldn’t save your card. Please allow this site to store data in your browser, then reload.' : '結果を保存できません。ブラウザのサイトデータの保存を許可して、再読み込みしてください。'}</p>
        ) : card ? (
          <CardReveal key={`${session.day}:${card.id}`} card={card} translation={translations?.[card.id]} entrance={session.entrance} />
        ) : !english && currentDraw !== null && excludedIds.includes(currentDraw) ? (
          <SavedCard key={currentDraw} id={currentDraw} />
        ) : currentDraw !== null ? (
          <p className={styles.notice} role="status">{english ? 'We can’t show today’s card. Please try again tomorrow.' : '今日引いたカードを表示できません。明日またお試しください。'}</p>
        ) : eligibleIds.length === 0 ? (
          <p className={styles.notice} role="status">{english ? 'No cards available.' : '現在、引けるカードはありません。'}</p>
        ) : (
          <Deck key={session.day} english={english} cardIds={eligibleIds} onDraw={(id, entrance) => void drawCard(session.day, id, entrance)} />
        )}
      </div>
      <p className={styles.rule}>
        {english ? (
          <><span>Free. No sign-in needed.</span> <span>One draw per day in each language.</span> <span>Resets at midnight, Japan time (JST).</span></>
        ) : (
          <><span>無料・ログイン不要。</span> <span>1日1回、日本時間の午前0時に更新。</span></>
        )}
      </p>
      <noscript><p className={styles.rule}>{english ? 'Enable JavaScript to draw a card.' : 'カードを引くにはJavaScriptを有効にしてください。'}</p></noscript>
    </section>
  );
}
