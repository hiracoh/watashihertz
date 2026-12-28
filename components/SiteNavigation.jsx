'use client';

import { usePageViews } from './usePageViews';
import MenuLink from './MenuLink';
import { usePathname } from 'next/navigation';
import { useEffect, useLayoutEffect, useRef, useState } from 'react';

export default function SiteNavigation({ siteName, analytics }) {
  const pathname = usePathname();
  usePageViews(pathname, analytics);
  const section = pathname?.split('/')[1];
  const nav = useRef(null);

  useLayoutEffect(() => {
    const header = nav.current?.closest('header');
    if (!header) return;
    const root = document.documentElement;
    const reveal = element => {
      if (!element || header.contains(element)) return;
      const top = element.getBoundingClientRect().top;
      if (top >= 0 && top < header.offsetHeight + 6) {
        element.scrollIntoView({ block: 'start' });
      }
    };
    const update = () => {
      root.style.setProperty('--header-height', header.offsetHeight + 'px');
      reveal(document.querySelector(':target'));
    };
    // A tall card can fit the viewport but still sit behind the sticky header.
    const onFocus = event => {
      if (event.target.matches(':focus-visible')) reveal(event.target);
    };
    update();
    const observer = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(update) : null;
    observer?.observe(header);
    document.addEventListener('focusin', onFocus);
    return () => {
      observer?.disconnect();
      document.removeEventListener('focusin', onFocus);
      root.style.removeProperty('--header-height');
    };
  }, []);

  return (
    <nav ref={nav} className="site-nav">
      <MenuLink href="/" className="site-nav-item" ariaCurrent={pathname === '/' ? 'page' : undefined}
        style={{ fontWeight:700, textDecoration:'none', color:'var(--ink)' }}>
        <img className="site-home-logo" src="/studio-jinrui.webp" width="162" height="104"
          alt={siteName + " ホーム"} />
      </MenuLink>
      <div className="site-nav-links">
        <MenuLink href="/gacha" className="site-nav-item" ariaCurrent={section === 'gacha' ? 'page' : undefined}
          style={{ textDecoration:'none', color:'#444' }}>今日の一枚</MenuLink>
        <ContentDropdown pathname={pathname} current={['content', 'cards', 'encyclopedias'].includes(section)} />
        <MenuLink href="/plans" className="site-nav-item" ariaCurrent={section === 'plans' ? 'page' : undefined}
          style={{ textDecoration:'none', color:'#444' }}>関わり方</MenuLink>
      </div>
    </nav>
  );
}

function ContentDropdown({ pathname, current }) {
  const [open, setOpen] = useState(false);
  const trigger = useRef(null);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <div
      className="content-dropdown"
      onPointerEnter={(event) => {
        if (event.pointerType === 'mouse') setOpen(true);
      }}
      onPointerLeave={(event) => {
        if (event.pointerType === 'mouse') setOpen(false);
      }}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}
      onKeyDown={(event) => {
        if (event.key === 'Escape' && open) {
          event.preventDefault();
          setOpen(false);
          trigger.current?.focus();
        }
      }}
    >
      <button
        ref={trigger}
        type="button"
        className="content-dropdown-trigger site-nav-item"
        aria-current={current ? 'true' : undefined}
        aria-expanded={open}
        aria-controls="content-dropdown-links"
        onClick={() => setOpen((value) => !value)}
      >
        コンテンツ <span aria-hidden="true" className="content-dropdown-chevron">⌄</span>
      </button>
      {open && (
        <div className="content-dropdown-list" id="content-dropdown-links">
          <MenuLink href="/content" onNavigate={() => setOpen(false)}>記事</MenuLink>
          <MenuLink href="/encyclopedias" onNavigate={() => setOpen(false)}>図鑑・雑誌</MenuLink>
          <MenuLink href="/cards" onNavigate={() => setOpen(false)}>カード</MenuLink>
        </div>
      )}
    </div>
  );
}
