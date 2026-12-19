'use client';

import MenuLink from './MenuLink';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';

export default function ContentDropdown() {
  const [open, setOpen] = useState(false);
  const trigger = useRef(null);
  const pathname = usePathname();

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
        className="content-dropdown-trigger"
        aria-expanded={open}
        aria-controls="content-dropdown-links"
        onClick={() => setOpen((value) => !value)}
      >
        コンテンツ <span aria-hidden="true" className="content-dropdown-chevron">⌄</span>
      </button>
      {open && (
        <div className="content-dropdown-list" id="content-dropdown-links">
          <MenuLink href="/content" onNavigate={() => setOpen(false)}>記事</MenuLink>
          <MenuLink href="/encyclopedias" onNavigate={() => setOpen(false)}>図鑑</MenuLink>
          <MenuLink href="/cards" onNavigate={() => setOpen(false)}>カード</MenuLink>
        </div>
      )}
    </div>
  );
}
