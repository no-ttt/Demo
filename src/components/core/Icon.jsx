import React from 'react';

/** Minimal wrapper around Lucide's CDN icon set (see assets/ICONS.md). Renders an <i data-lucide> tag that the Lucide script hydrates into inline SVG. */
export function Icon({ name, size = 18, strokeWidth = 1.75, color = 'currentColor' }) {
  return React.createElement('i', {
    'data-lucide': name,
    style: { width: size, height: size, color, display: 'inline-block', verticalAlign: 'middle', strokeWidth },
  });
}
