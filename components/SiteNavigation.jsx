'use client';

import { usePageViews } from './usePageViews';
import MenuLink from './MenuLink';
import { usePathname } from 'next/navigation';
import { useEffect, useLayoutEffect, useRef, useState } from 'react';

export default function SiteNavigation({ siteName, english, counterparts, analytics }) {
  const pathname = usePathname();
  usePageViews(pathname, analytics);
  const section = pathname?.split('/')[1];
  const nav = useRef(null);
  const home = english ? '/en' : '/';
  const otherPath = counterparts[pathname] ?? (english ? '/' : '/en');
  const homeOnly = pathname !== home && !counterparts[pathname];

  // Client navigation can resolve a fragment before the browser expands its details.
  useLayoutEffect(() => {
    if (!english || window.location.hash !== '#use') return;
    const target = document.getElementById('use');
    const details = target?.closest('details');
    if (details) {
      details.open = true;
      target.scrollIntoView({ block: 'start' });
    }
  }, [pathname, english]);

  useLayoutEffect(() => {
    const header = nav.current?.closest('header');
    if (!header) return;
    const root = document.documentElement;
    let sticky = true;
    const reveal = element => {
      if (!sticky || !element || header.contains(element)) return;
      const top = element.getBoundingClientRect().top;
      if (top >= 0 && top < header.offsetHeight + 6) {
        element.scrollIntoView({ block: 'start' });
      }
    };
    const update = () => {
      // Keep at least three quarters of the viewport available for the work.
      const height = header.offsetHeight;
      sticky = height <= window.innerHeight / 4;
      header.style.position = sticky ? 'sticky' : 'relative';
      root.style.setProperty('--header-height', sticky ? height + 'px' : '0px');
      reveal(document.querySelector(':target'));
    };
    // A tall card can fit the viewport but still sit behind the sticky header.
    const onFocus = event => {
      if (event.target.matches(':focus-visible')) reveal(event.target);
    };
    update();
    const observer = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(update) : null;
    observer?.observe(header);
    window.addEventListener('resize', update);
    document.addEventListener('focusin', onFocus);
    return () => {
      observer?.disconnect();
      window.removeEventListener('resize', update);
      document.removeEventListener('focusin', onFocus);
      root.style.removeProperty('--header-height');
    };
  }, []);

  return (
    <nav ref={nav} className="site-nav">
      <MenuLink href={home} className="site-nav-item" ariaCurrent={pathname === home ? 'page' : undefined}
        style={{ fontWeight:700, textDecoration:'none', color:'var(--ink)' }}>
        <img className="site-home-logo" src="/studio-jinrui.webp" width="162" height="104"
          alt={siteName + (english ? " Home" : " ホーム")} />
      </MenuLink>
      <div className="site-nav-links">
        {english ? (
          <>
            <MenuLink href="/en/gacha" className="site-nav-item" ariaCurrent={pathname === '/en/gacha' ? 'page' : undefined}>Card of the Day</MenuLink>
            <ContentDropdown english pathname={pathname} current={pathname.startsWith('/en/') && !['/en/guide', '/en/plans', '/en/gacha', '/en/analytics'].includes(pathname)} />
            <MenuLink href="/en/plans" className="site-nav-item" ariaCurrent={pathname === '/en/plans' ? 'page' : undefined}>Ways to Engage</MenuLink>
          </>
        ) : (
          <>
            <MenuLink href="/gacha" className="site-nav-item" ariaCurrent={section === 'gacha' ? 'page' : undefined}
              style={{ textDecoration:'none', color:'#444' }}>今日の一枚</MenuLink>
            <ContentDropdown pathname={pathname} current={['content', 'cards', 'encyclopedias'].includes(section)} />
            <MenuLink href="/plans" className="site-nav-item" ariaCurrent={section === 'plans' ? 'page' : undefined}
              style={{ textDecoration:'none', color:'#444' }}>関わり方</MenuLink>
          </>
        )}
      </div>
      <div className="site-languages">
        {english
          ? <a lang="ja" hrefLang="ja" href={otherPath} className="site-nav-item">日本語</a>
          : <span lang="ja" aria-current="true" className="site-nav-item">日本語</span>}
        {english
          ? <span lang="en" aria-current="true" className="site-nav-item">English</span>
          : <a lang="en" hrefLang="en" href={otherPath} className="site-nav-item">
              {homeOnly ? 'English Home' : 'English'}
            </a>}
      </div>
    </nav>
  );
}

function ContentDropdown({ pathname, current, english = false }) {
  const [open, setOpen] = useState(false);
  const trigger = useRef(null);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <div
      className="content-dropdown"
      onPointerEnter={(event) => {
        if (!english && event.pointerType === 'mouse') setOpen(true);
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
        {english ? 'Works' : 'コンテンツ'} <span aria-hidden="true" className="content-dropdown-chevron">⌄</span>
      </button>
      {open && (
        <div className="content-dropdown-list" id="content-dropdown-links">
          {english ? (
            <>
              <MenuLink href="/en/cards" onNavigate={() => setOpen(false)}>Cards</MenuLink>
              <MenuLink href="/en/encyclopedias" onNavigate={() => setOpen(false)}>Illustrated Guides</MenuLink>
              <a href="/content?hl=en" aria-label="Articles (list in Japanese)" title="Article list in Japanese">Articles</a>
            </>
          ) : <>
            <MenuLink href="/content" onNavigate={() => setOpen(false)}>記事</MenuLink>
            <MenuLink href="/encyclopedias" onNavigate={() => setOpen(false)}>図鑑・雑誌</MenuLink>
            <MenuLink href="/cards" onNavigate={() => setOpen(false)}>カード</MenuLink>
          </>}
        </div>
      )}
    </div>
  );
}
