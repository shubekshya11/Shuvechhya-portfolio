'use client';

import React, { useState } from 'react';

/**
 * Navigation component with logo on left edge and nav links on right.
 */
export function Navigation() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <nav className="static block w-full min-w-0 py-4" style={{ borderBottom: '1px solid var(--color-stone)' }}>
      <div className="flex w-full min-w-0 items-center justify-end">
        {/* Desktop Navigation Links on right edge */}
        <div className="hidden md:flex items-center gap-8">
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
            href="#projects"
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
            Projects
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

        {/* Mobile Menu Button (hidden on desktop) */}
        <button
          className="flex md:hidden"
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
      </div>

      {/* Mobile Navigation Links */}
      <div
        className={`md:hidden flex w-full min-w-0 flex-col gap-4 pt-4 ${
          isMobileMenuOpen ? 'flex' : 'hidden'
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
          href="#projects"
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
          Projects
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
    </nav>
  );
}
