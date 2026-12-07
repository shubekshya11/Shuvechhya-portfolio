import React from 'react';

type BorderColor = 'stone' | 'charcoal' | 'brown';
type BorderRadius = 'none' | 'sm' | 'md';

interface FineBorderProps {
  children: React.ReactNode;
  color?: BorderColor;
  radius?: BorderRadius;
  className?: string;
  as?: 'div' | 'section' | 'article' | 'aside';
}

const borderColors: Record<BorderColor, string> = {
  stone: 'var(--color-stone)',
  charcoal: 'var(--color-charcoal)',
  brown: 'var(--color-brown)',
};

const borderRadii: Record<BorderRadius, string> = {
  none: '0',
  sm: '2px',
  md: '4px',
};

/**
 * FineBorder component for editorial fine borders.
 *
 * Wraps content with a 1px subtle border in the specified color.
 * Minimal border radius options available (0, 2px, 4px).
 *
 * @example
 * <FineBorder color="stone">
 *   <p>Content with fine border</p>
 * </FineBorder>
 *
 * @example
 * <FineBorder color="charcoal" radius="md" as="section">
 *   <h2>Section with border</h2>
 * </FineBorder>
 */
export function FineBorder({
  children,
  color = 'stone',
  radius = 'none',
  className = '',
  as: Component = 'div',
}: FineBorderProps) {
  const style: React.CSSProperties = {
    border: '1px solid',
    borderColor: borderColors[color],
    borderRadius: borderRadii[radius],
  };

  return (
    <Component className={className} style={style}>
      {children}
    </Component>
  );
}
