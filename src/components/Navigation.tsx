'use client';

import React from 'react';

/**
 * Navigation component with name wordmark and navigation links.
 */
export function Navigation() {
  return (
    <nav className="w-full py-8 md:py-12">
      <div className="px-6 md:px-12 lg:px-16">
        <div className="flex items-center justify-between">
          {/* Name Wordmark */}
          <div className="flex items-center">
            <span
              style={{
                fontFamily: 'var(--font-poppins)',
                fontWeight: 700,
                fontSize: '1.5rem',
                color: 'var(--color-charcoal)',
                letterSpacing: '-0.01em',
              }}
            >
              Shuvechhya Lama
            </span>
            <span
              style={{
                width: '6px',
                height: '6px',
                backgroundColor: 'var(--color-brown)',
                borderRadius: '50%',
                marginLeft: '0.5rem',
              }}
            />
          </div>

          {/* Navigation Links */}
          <div className="flex items-center gap-8">
            <a
              href="#work"
              className="motion-subtle"
              style={{
                fontFamily: 'var(--font-poppins)',
                fontWeight: 500,
                fontSize: '1rem',
                color: 'var(--color-charcoal)',
                textDecoration: 'none',
                transition: 'color 0.3s ease',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.color = 'var(--color-brown)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.color = 'var(--color-charcoal)';
              }}
            >
              Work
            </a>
            <a
              href="#about"
              className="motion-subtle"
              style={{
                fontFamily: 'var(--font-poppins)',
                fontWeight: 500,
                fontSize: '1rem',
                color: 'var(--color-charcoal)',
                textDecoration: 'none',
                transition: 'color 0.3s ease',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.color = 'var(--color-brown)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.color = 'var(--color-charcoal)';
              }}
            >
              About
            </a>
            <a
              href="#contact"
              className="motion-subtle"
              style={{
                fontFamily: 'var(--font-poppins)',
                fontWeight: 500,
                fontSize: '1rem',
                color: 'var(--color-charcoal)',
                textDecoration: 'none',
                transition: 'color 0.3s ease',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.color = 'var(--color-brown)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.color = 'var(--color-charcoal)';
              }}
            >
              Contact
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
}
