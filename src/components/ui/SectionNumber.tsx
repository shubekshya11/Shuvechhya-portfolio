import React from 'react';

interface SectionNumberProps {
  number: number | string;
  className?: string;
}

/**
 * SectionNumber component for editorial section numbering.
 *
 * Displays a section number (e.g., "01", "02", "03") in Poppins
 * with muted brown color and uppercase styling.
 *
 * @example
 * <SectionNumber number={1} />
 * <SectionNumber number="01" className="mb-4" />
 */
export function SectionNumber({ number, className = '' }: SectionNumberProps) {
  const formattedNumber = typeof number === 'number'
    ? number.toString().padStart(2, '0')
    : number;

  return (
    <span
      className={`section-number ${className}`}
      style={{
        fontFamily: 'var(--font-poppins)',
        fontWeight: 400,
        fontSize: '0.75rem',
        lineHeight: '1.5',
        letterSpacing: '0.1em',
        textTransform: 'uppercase',
        color: 'var(--color-brown)',
      }}
    >
      {formattedNumber}
    </span>
  );
}
