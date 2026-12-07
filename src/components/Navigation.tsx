import React from 'react';

/**
 * Minimal navigation component with editorial branding.
 */
export function Navigation() {
  return (
    <nav className="w-full py-8 md:py-12">
      <div className="px-6 md:px-12 lg:px-16">
        <div className="flex items-center">
          <div
            className="typography-caption tracking-widest"
            style={{
              fontFamily: 'var(--font-poppins)',
              fontSize: '0.75rem',
              fontWeight: 400,
              lineHeight: '1.5',
              letterSpacing: '0.1em',
              textTransform: 'uppercase',
              color: 'var(--color-charcoal)',
            }}
          >
            PORTFOLIO / 2026
          </div>
        </div>
      </div>
    </nav>
  );
}
