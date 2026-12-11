'use client';

import React from 'react';
import Image from 'next/image';
import { FaGithub, FaLinkedin } from 'react-icons/fa';

export function Hero() {
  return (
    <section
      className="block w-full min-w-0 py-24 md:py-32 motion-subtle"
      style={{
        animation: 'fadeInUp 0.8s cubic-bezier(0.4, 0, 0.2, 1) forwards',
        opacity: 0,
        borderBottom: '1px solid var(--color-stone)',
      }}
    >
      <div className="grid grid-cols-1 md:grid-cols-[1fr_auto] gap-8 md:gap-12 items-center">
        {/* Left Column: Text Content */}
        <div className="w-full min-w-0">
          {/* Name */}
          <h1
            className="w-full min-w-0 text-6xl md:text-7xl leading-[1.1]"
            style={{
              fontFamily: 'var(--font-dm-serif-display)',
              fontWeight: 400,
              color: 'var(--color-charcoal)',
              letterSpacing: '-0.02em',
            }}
          >
            Shuvechhya Lama
          </h1>

          {/* Tagline */}
          <p
            className="mt-6 mb-8 w-full min-w-0 text-lg md:text-xl"
            style={{
              fontFamily: 'var(--font-poppins)',
              fontWeight: 400,
              color: 'var(--color-charcoal)',
              lineHeight: '1.7',
              letterSpacing: '0.005em',
              maxWidth: '34ch',
              textBalance: 'true',
            } as React.CSSProperties}
          >
            Web developer focused on clean UI, performance, and meaningful digital experiences.
          </p>

          {/* Email Link */}
          <a
            href="mailto:shubekshya22@gmail.com"
            className="inline-block motion-subtle mt-8"
            style={{
              fontFamily: 'var(--font-poppins)',
              fontSize: '1rem',
              fontWeight: 500,
              color: 'var(--color-brown)',
              textDecoration: 'none',
              padding: '0.75rem 1.5rem',
              border: '1px solid var(--color-brown)',
              borderRadius: '4px',
              transition: 'color 0.3s ease, backgroundColor 0.3s ease, borderColor 0.3s ease',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.color = 'var(--color-charcoal)';
              e.currentTarget.style.borderColor = 'var(--color-charcoal)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.color = 'var(--color-brown)';
              e.currentTarget.style.borderColor = 'var(--color-brown)';
            }}
          >
            Let's Talk
          </a>

          {/* Social Links */}
          <div className="flex gap-6 mt-6">
            <a
              href="https://github.com/shubekshya11"
              target="_blank"
              rel="noopener noreferrer"
              className="motion-subtle"
              style={{
                color: 'var(--color-brown)',
                transition: 'color 0.3s ease',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.color = 'var(--color-charcoal)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.color = 'var(--color-brown)';
              }}
            >
              <FaGithub size={24} />
            </a>
            <a
              href="https://www.linkedin.com/in/shuvechhya-l-a7b122413/"
              target="_blank"
              rel="noopener noreferrer"
              className="motion-subtle"
              style={{
                color: 'var(--color-brown)',
                transition: 'color 0.3s ease',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.color = 'var(--color-charcoal)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.color = 'var(--color-brown)';
              }}
            >
              <FaLinkedin size={24} />
            </a>
          </div>
        </div>

        {/* Right Column: Photo */}
        <div className="hidden md:block w-full min-w-0">
          <div
            className="relative"
            style={{
              width: '280px',
              height: '280px',
              borderRadius: '50%',
              overflow: 'hidden',
              border: '1px solid var(--color-stone)',
            }}
          >
            <Image
              src="/images/profile11.jpg"
              alt="Shuvechhya Lama"
              fill
              className="object-cover"
              priority
            />
          </div>
        </div>
      </div>
    </section>
  );
}
