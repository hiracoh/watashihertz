'use client';

import MenuLink from './MenuLink';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';

export default function SiteNavigation() {
  const pathname = usePathname();
  const section = pathname?.split('/')[1];

  return (
    <nav className="site-nav">
      <MenuLink href="/" className="site-nav-item" ariaCurrent={pathname === '/' ? 'page' : undefined}
        style={{ fontWeight:700, textDecoration:'none', color:'var(--ink)' }}>
        <span className="site-home-name">ワタシヘルツ</span>
        <span className="site-home-mobile">
          <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor"
            strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
            <path d="m3 10 9-7 9 7M5.5 9v10a1.5 1.5 0 0 0 1.5 1.5h3v-5.75h4v5.75h3a1.5 1.5 0 0 0 1.5-1.5V9" />
          </svg>
          <span className="site-home-label">ホーム</span>
        </span>
      </MenuLink>
      <div className="site-nav-links">
        <MenuLink href="/gacha" className="site-nav-item" ariaCurrent={section === 'gacha' ? 'page' : undefined}
          style={{ textDecoration:'none', color:'#444' }}>今日の一枚</MenuLink>
        <ContentDropdown pathname={pathname} current={['content', 'cards', 'encyclopedias'].includes(section)} />
        <MenuLink href="/plans" className="site-nav-item" ariaCurrent={section === 'plans' ? 'page' : undefined}
          style={{ textDecoration:'none', color:'#444' }}>サポート</MenuLink>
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
