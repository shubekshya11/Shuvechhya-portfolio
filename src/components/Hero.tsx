'use client';

import React from 'react';

/**
 * Hero component with editorial typography and subtle entrance animation.
 */
export function Hero() {
  return (
    <section
      className="w-full py-16 md:py-24 lg:py-32 motion-subtle"
      style={{
        animation: 'fadeInUp 0.8s cubic-bezier(0.4, 0, 0.2, 1) forwards',
        opacity: 0,
      }}
    >
      <div className="px-6 md:px-12 lg:px-16">
        <div className="max-w-3xl">
          {/* Main Headline */}
          <h1
            className="mb-8 text-4xl md:text-5xl lg:text-6xl leading-tight"
            style={{
              fontFamily: 'var(--font-dm-serif-display)',
              fontWeight: 400,
              color: 'var(--color-charcoal)',
              letterSpacing: '-0.02em',
            }}
          >
            I make things{' '}
            <span
              className="italic"
              style={{
                color: 'var(--color-brown)',
              }}
            >
              for the web.
            </span>
          </h1>

          {/* Supporting Text */}
          <p
            className="mb-12 text-lg md:text-xl max-w-2xl"
            style={{
              fontFamily: 'var(--font-poppins)',
              fontWeight: 400,
              color: 'var(--color-charcoal)',
              lineHeight: '1.7',
              letterSpacing: '0.005em',
            }}
          >
            Full-stack developer exploring the space between thoughtful
            interfaces and functional systems.
          </p>

          {/* Location and Availability */}
          <div className="mb-12 space-y-2">
            <div
              className="typography-caption"
              style={{
                fontFamily: 'var(--font-poppins)',
                fontSize: '0.75rem',
                fontWeight: 400,
                lineHeight: '1.5',
                letterSpacing: '0.05em',
                textTransform: 'uppercase',
                color: 'var(--color-brown)',
              }}
            >
              Kathmandu, Nepal
            </div>
            <div
              className="typography-caption"
              style={{
                fontFamily: 'var(--font-poppins)',
                fontSize: '0.75rem',
                fontWeight: 400,
                lineHeight: '1.5',
                letterSpacing: '0.05em',
                textTransform: 'uppercase',
                color: 'var(--color-brown)',
              }}
            >
              Available for junior developer opportunities
            </div>
          </div>

          {/* Action Links */}
          <div className="flex flex-col sm:flex-row gap-4 sm:gap-8">
            <a
              href="#work"
              className="inline-block motion-subtle"
              style={{
                fontFamily: 'var(--font-poppins)',
                fontSize: '1rem',
                fontWeight: 500,
                color: 'var(--color-brown)',
                textDecoration: 'underline',
                textUnderlineOffset: '3px',
                textDecorationThickness: '1px',
                transition: 'color 0.3s ease',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.color = 'var(--color-charcoal)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.color = 'var(--color-brown)';
              }}
            >
              Explore my work
            </a>
            <a
              href="#contact"
              className="inline-block motion-subtle"
              style={{
                fontFamily: 'var(--font-poppins)',
                fontSize: '1rem',
                fontWeight: 500,
                color: 'var(--color-brown)',
                textDecoration: 'underline',
                textUnderlineOffset: '3px',
                textDecorationThickness: '1px',
                transition: 'color 0.3s ease',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.color = 'var(--color-charcoal)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.color = 'var(--color-brown)';
              }}
            >
              Get in touch
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
