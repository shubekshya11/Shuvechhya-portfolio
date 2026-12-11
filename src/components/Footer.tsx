import React from 'react';

export function Footer() {
  return (
    <footer
      className="block w-full min-w-0 pt-8 md:pt-12 mt-8 md:mt-12"
      style={{
        borderTop: '1px solid var(--color-stone)',
      }}
    >
      <p
        className="text-sm md:text-base text-center"
        style={{
          fontFamily: 'var(--font-poppins)',
          fontWeight: 400,
          color: 'var(--color-brown)',
          letterSpacing: '0.005em',
        }}
      >
        Kathmandu, Nepal · © 2026 Shuvechhya Lama
      </p>
    </footer>
  );
}
