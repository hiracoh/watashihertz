'use client';

import { useRouter } from 'next/navigation';

/** @param {{ href: string, className?: string, style?: import('react').CSSProperties, children: import('react').ReactNode, onNavigate?: () => void }} props */
export default function MenuLink({ href, className, style, children, onNavigate }) {
  const router = useRouter();

  function navigate(event) {
    if (event.defaultPrevented || event.button !== 0 ||
        event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
      return;
    }

    event.preventDefault();
    onNavigate?.();
    router.push(href);
  }

  return <a href={href} className={className} style={style} onClick={navigate}>{children}</a>;
}
