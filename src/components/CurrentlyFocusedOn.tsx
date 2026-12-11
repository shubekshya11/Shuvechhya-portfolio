'use client';

import React from 'react';

export function CurrentlyFocusedOn() {
  return (
    <section
      className="block w-full min-w-0 pt-16 md:pt-24 pb-8 md:pb-12"
      style={{
        borderTop: '1px solid var(--color-stone)',
      }}
    >
      <div className="grid grid-cols-1 md:grid-cols-[14rem_1fr] gap-8 md:gap-12">
        {/* Left Column: Label and Heading */}
        <div className="w-full min-w-0">
          <span
            className="block"
            style={{
              fontFamily: 'var(--font-poppins)',
              fontSize: '0.75rem',
              fontWeight: 500,
              letterSpacing: '0.1em',
              textTransform: 'uppercase',
              color: 'var(--color-brown)',
            }}
          >
            Focus
          </span>
          <h2
            className="mt-4 text-2xl sm:text-3xl md:text-4xl"
            style={{
              fontFamily: 'var(--font-dm-serif-display)',
              fontWeight: 400,
              color: 'var(--color-charcoal)',
              letterSpacing: '-0.01em',
              lineHeight: '1.2',
            }}
          >
            Currently Focused On
          </h2>
        </div>

        {/* Right Column: Content */}
        <div className="w-full min-w-0">
          <div className="space-y-4 md:space-y-6">
            <p
              className="text-sm md:text-base"
              style={{
                fontFamily: 'var(--font-poppins)',
                fontWeight: 500,
                color: 'var(--color-charcoal)',
                letterSpacing: '0.01em',
                textTransform: 'uppercase',
              }}
            >
              Learning, building, and freelancing.
            </p>

            <p
              className="text-base md:text-lg"
              style={{
                fontFamily: 'var(--font-poppins)',
                fontWeight: 400,
                color: 'var(--color-charcoal)',
                lineHeight: '1.7',
                letterSpacing: '0.005em',
              }}
            >
              Currently strengthening my full-stack development skills, working on client projects, and exploring better ways to build useful, performant web experiences.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
