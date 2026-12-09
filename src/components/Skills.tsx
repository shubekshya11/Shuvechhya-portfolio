'use client';

import React from 'react';
import { SectionNumber } from './ui/SectionNumber';

const skills = [
  'React.js',
  'Node.js',
  'Next.js',
  'PostgreSQL',
  'Tailwind CSS',
  'MySQL',
  'Express.js',
  'TypeScript',
  'JavaScript',
  'HTML',
  'CSS',
];

export function Skills() {
  return (
    <section
      className="w-full py-16 md:py-24 lg:py-32"
      style={{
        borderTop: '1px solid var(--color-stone)',
      }}
    >
      <div className="px-6 md:px-12 lg:px-16">
        <div className="max-w-3xl">
          {/* Section Header */}
          <div className="mb-8 md:mb-12">
            <SectionNumber number={1} className="mb-4" />
            <h2
              className="text-3xl md:text-4xl lg:text-5xl"
              style={{
                fontFamily: 'var(--font-dm-serif-display)',
                fontWeight: 400,
                color: 'var(--color-charcoal)',
                letterSpacing: '-0.01em',
                lineHeight: '1.2',
              }}
            >
              Skills & Technologies
            </h2>
          </div>

          {/* Skills Grid */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 justify-items-center">
            {skills.map((skill, index) => (
              <div
                key={skill}
                className="motion-subtle"
                style={{
                  opacity: 0,
                  animation: `fadeInUp 0.8s cubic-bezier(0.4, 0, 0.2, 1) forwards ${index * 0.05}s`,
                }}
              >
                <div
                  style={{
                    fontFamily: 'var(--font-poppins)',
                    fontSize: '1rem',
                    fontWeight: 400,
                    color: 'var(--color-charcoal)',
                    padding: '0.75rem 1rem',
                    border: '1px solid var(--color-stone)',
                    borderRadius: '4px',
                    textAlign: 'center',
                    transition: 'border-color 0.3s ease, color 0.3s ease',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = 'var(--color-brown)';
                    e.currentTarget.style.color = 'var(--color-brown)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = 'var(--color-stone)';
                    e.currentTarget.style.color = 'var(--color-charcoal)';
                  }}
                >
                  {skill}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
