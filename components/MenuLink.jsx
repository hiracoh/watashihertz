'use client';

import { useRouter } from 'next/navigation';

/** @param {{ href: string, id?: string, className?: string, style?: import('react').CSSProperties, children: import('react').ReactNode, onNavigate?: () => void, ariaCurrent?: import('react').AriaAttributes['aria-current'] }} props */
export default function MenuLink({ href, id, className, style, children, onNavigate, ariaCurrent }) {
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

  return <a href={href} id={id} className={className} style={style} aria-current={ariaCurrent} onClick={navigate}>{children}</a>;
}
