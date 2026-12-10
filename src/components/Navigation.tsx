'use client';

import React, { useState } from 'react';

/**
 * Navigation component with name wordmark and navigation links.
 */
export function Navigation() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <nav className="w-full py-6 md:py-8 lg:py-12">
      <div className="px-4 md:px-6 lg:px-12 xl:px-16">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          {/* Name Wordmark */}
          <div className="flex items-center">
            <span
              style={{
                fontFamily: 'var(--font-poppins)',
                fontWeight: 700,
                fontSize: 'clamp(1.25rem, 4vw, 1.5rem)',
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

          {/* Mobile Menu Button */}
          <button
            className="md:hidden self-end"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle menu"
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '4px',
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              padding: '4px',
            }}
          >
            <span
              style={{
                width: '24px',
                height: '2px',
                backgroundColor: 'var(--color-charcoal)',
                transition: 'transform 0.3s ease',
                transform: isMobileMenuOpen ? 'rotate(45deg) translate(5px, 5px)' : 'none',
              }}
            />
            <span
              style={{
                width: '24px',
                height: '2px',
                backgroundColor: 'var(--color-charcoal)',
                transition: 'opacity 0.3s ease',
                opacity: isMobileMenuOpen ? 0 : 1,
              }}
            />
            <span
              style={{
                width: '24px',
                height: '2px',
                backgroundColor: 'var(--color-charcoal)',
                transition: 'transform 0.3s ease',
                transform: isMobileMenuOpen ? 'rotate(-45deg) translate(5px, -5px)' : 'none',
              }}
            />
          </button>

          {/* Navigation Links */}
          <div
            className={`flex flex-col md:flex-row md:items-center gap-4 md:gap-8 ${
              isMobileMenuOpen ? 'flex' : 'hidden md:flex'
            }`}
          >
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
              onClick={() => setIsMobileMenuOpen(false)}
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
              onClick={() => setIsMobileMenuOpen(false)}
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
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Contact
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
}
