'use client';

import { useLayoutEffect, useRef } from 'react';

const minimumScale = 0.84;

export default function ArticleTitleFit() {
  const probeRef = useRef<HTMLSpanElement>(null);

  useLayoutEffect(() => {
    const probe = probeRef.current;
    const grid = probe?.parentElement;
    const headings = Array.from(grid?.querySelectorAll<HTMLHeadingElement>('[data-article-title]') ?? []);
    if (!probe || !grid || !headings.length) return;

    const canvas = document.createElement('canvas').getContext('2d');
    if (!canvas) return;

    let active = true;
    let fontReady = false;
    let gridWidth = -1;
    let textUnit = -1;
    let measuredFont = '';
    const widths = new Map<string, number>();

    const fit = () => {
      if (!active || !fontReady) return;
      const nextGridWidth = grid.clientWidth;
      const nextTextUnit = probe.getBoundingClientRect().width;
      if (gridWidth === nextGridWidth && textUnit === nextTextUnit) return;
      gridWidth = nextGridWidth;
      textUnit = nextTextUnit;

      const { fontStyle, fontWeight, fontSize, fontFamily } = getComputedStyle(headings[0]);
      const font = `${fontStyle} ${fontWeight} ${fontSize} ${fontFamily}`;
      if (font !== measuredFont) {
        measuredFont = font;
        widths.clear();
        canvas.font = font;
      }
      const measurements = headings.map(heading => {
        const title = (heading.textContent ?? '').trim().replace(/\s+/g, ' ');
        let width = widths.get(title);
        if (width === undefined) {
          width = canvas.measureText(title).width;
          widths.set(title, width);
        }
        const available = heading.getBoundingClientRect().width;
        // Keep long titles at full size when shrinking cannot save a line.
        const scale = width > available ? (available - 1) / width : 1;
        return scale >= minimumScale && scale < 1 ? scale.toFixed(4) : '';
      });

      headings.forEach((heading, index) => {
        const scale = measurements[index];
        if (scale) heading.style.setProperty('--article-title-scale', scale);
        else heading.style.removeProperty('--article-title-scale');
      });
    };

    const observer = typeof ResizeObserver === 'undefined' ? undefined : new ResizeObserver(() => fit());
    observer?.observe(grid);
    observer?.observe(probe);
    void Promise.resolve(document.fonts?.ready).then(() => {
      if (!active) return;
      fontReady = true;
      fit();
    });

    return () => {
      active = false;
      observer?.disconnect();
      headings.forEach(heading => heading.style.removeProperty('--article-title-scale'));
    };
  }, []);

  return <span ref={probeRef} aria-hidden="true" style={{ position: 'absolute', width: '1em', height: 0, visibility: 'hidden' }} />;
}
