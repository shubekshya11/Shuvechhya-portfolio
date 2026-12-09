import React from 'react';

interface SectionNumberProps {
  number: number | string;
  className?: string;
}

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
