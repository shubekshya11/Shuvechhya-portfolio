'use client';

import React from 'react';
import { FaEnvelope, FaLinkedin, FaGithub } from 'react-icons/fa';

export function Contact() {
  return (
    <section
      id="contact"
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
            Contact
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
            # Let's build something together.
          </h2>
        </div>

        {/* Right Column: Content */}
        <div className="w-full min-w-0">
          <p
            className="mb-8 md:mb-12 text-base md:text-lg"
            style={{
              fontFamily: 'var(--font-poppins)',
              fontWeight: 400,
              color: 'var(--color-charcoal)',
              lineHeight: '1.7',
              letterSpacing: '0.005em',
            }}
          >
            Have a project in mind, an opportunity, or just want to connect? Feel free to reach out.
          </p>

          <div className="space-y-4 md:space-y-6">
            <div>
              <a
                href="mailto:shubekshya22@gmail.com"
                className="motion-subtle inline-flex items-center gap-3"
                style={{
                  fontFamily: 'var(--font-poppins)',
                  fontSize: '1rem',
                  fontWeight: 400,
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
                <FaEnvelope size={20} />
                shubekshya22@gmail.com
              </a>
            </div>

            <div>
              <a
                href="https://www.linkedin.com/in/shuvechhya-l-a7b122413/"
                target="_blank"
                rel="noopener noreferrer"
                className="motion-subtle inline-flex items-center gap-3"
                style={{
                  fontFamily: 'var(--font-poppins)',
                  fontSize: '1rem',
                  fontWeight: 400,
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
                <FaLinkedin size={20} />
                LinkedIn
              </a>
            </div>

            <div>
              <a
                href="https://github.com/shubekshya11"
                target="_blank"
                rel="noopener noreferrer"
                className="motion-subtle inline-flex items-center gap-3"
                style={{
                  fontFamily: 'var(--font-poppins)',
                  fontSize: '1rem',
                  fontWeight: 400,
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
                <FaGithub size={20} />
                GitHub
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
