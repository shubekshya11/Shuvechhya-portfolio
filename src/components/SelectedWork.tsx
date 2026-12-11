'use client';

import React from 'react';
import { workExperience } from '@/data/work-experience';

export function SelectedWork() {
  return (
    <section
      id="work"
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
            Work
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
            Work Experience
          </h2>
        </div>

        {/* Right Column: Work Experience Entries */}
        <div className="w-full min-w-0">
          {workExperience.map((job, index) => (
            <div
              key={job.id}
              className="py-10"
              style={{
                borderBottom:
                  index < workExperience.length - 1
                    ? '1px solid var(--color-stone)'
                    : 'none',
              }}
            >
              <div className="grid grid-cols-1 md:grid-cols-[1fr_auto] gap-6 md:gap-8">
                {/* Main Column */}
                <div className="w-full min-w-0">
                  <h3
                    className="mb-2 text-lg md:text-xl"
                    style={{
                      fontFamily: 'var(--font-dm-serif-display)',
                      fontWeight: 400,
                      color: 'var(--color-charcoal)',
                      letterSpacing: '-0.01em',
                      lineHeight: '1.2',
                    }}
                  >
                    0{index + 1} — {job.title}
                  </h3>
                  <p
                    className="mb-3 text-sm md:text-base"
                    style={{
                      fontFamily: 'var(--font-poppins)',
                      fontWeight: 400,
                      color: 'var(--color-brown)',
                      letterSpacing: '0.01em',
                    }}
                  >
                    {job.date}
                  </p>
                  <p
                    className="mb-4 text-sm md:text-base"
                    style={{
                      fontFamily: 'var(--font-poppins)',
                      fontWeight: 500,
                      color: 'var(--color-charcoal)',
                      letterSpacing: '0.01em',
                    }}
                  >
                    {job.company}
                  </p>
                  <ul
                    className="space-y-2 md:space-y-3"
                    style={{
                      fontFamily: 'var(--font-poppins)',
                      fontSize: '0.875rem md:text-base',
                      fontWeight: 400,
                      color: 'var(--color-charcoal)',
                      lineHeight: '1.6',
                      letterSpacing: '0.005em',
                      paddingLeft: '1.5rem',
                      listStyleType: 'disc',
                    }}
                  >
                    {job.description.map((item, i) => (
                      <li key={i}>
                        {item}
                      </li>
                    ))}
                  </ul>
                  {/* Client Links for Freelance entry */}
                  {job.clients && job.clients.length > 0 && (
                    <div className="mt-4 space-y-2">
                      {job.clients.map((client, clientIndex) => (
                        <div key={clientIndex}>
                          <span
                            className="text-sm font-medium"
                            style={{
                              fontFamily: 'var(--font-poppins)',
                              fontWeight: 500,
                              color: 'var(--color-charcoal)',
                            }}
                          >
                            {client.name}
                          </span>
                          <div className="flex flex-wrap gap-3 mt-1">
                            {client.links?.github && (
                              <a
                                href={client.links.github}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label={`${client.name} GitHub repository (opens in new tab)`}
                                className="motion-subtle text-sm"
                                style={{
                                  fontFamily: 'var(--font-poppins)',
                                  fontWeight: 400,
                                  color: 'var(--color-brown)',
                                  textDecoration: 'none',
                                  transition: 'color 0.3s ease, text-decoration 0.3s ease',
                                }}
                                onMouseEnter={(e) => {
                                  e.currentTarget.style.color = 'var(--color-charcoal)';
                                  e.currentTarget.style.textDecoration = 'underline';
                                }}
                                onMouseLeave={(e) => {
                                  e.currentTarget.style.color = 'var(--color-brown)';
                                  e.currentTarget.style.textDecoration = 'none';
                                }}
                              >
                                GitHub ↗
                              </a>
                            )}
                            {client.links?.demo && (
                              <a
                                href={client.links.demo}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label={`${client.name} live demo (opens in new tab)`}
                                className="motion-subtle text-sm"
                                style={{
                                  fontFamily: 'var(--font-poppins)',
                                  fontWeight: 400,
                                  color: 'var(--color-brown)',
                                  textDecoration: 'none',
                                  transition: 'color 0.3s ease, text-decoration 0.3s ease',
                                }}
                                onMouseEnter={(e) => {
                                  e.currentTarget.style.color = 'var(--color-charcoal)';
                                  e.currentTarget.style.textDecoration = 'underline';
                                }}
                                onMouseLeave={(e) => {
                                  e.currentTarget.style.color = 'var(--color-brown)';
                                  e.currentTarget.style.textDecoration = 'none';
                                }}
                              >
                                Live demo ↗
                              </a>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* Side Column: Links */}
                <div className="w-full min-w-0 md:text-right md:min-w-[10rem]">
                  {job.links && (job.links.github || job.links.demo) && (
                    <div className="flex flex-col gap-2 md:items-end">
                      {job.links.github && (
                        <a
                          href={job.links.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`${job.title} GitHub repository (opens in new tab)`}
                          className="motion-subtle text-sm"
                          style={{
                            fontFamily: 'var(--font-poppins)',
                            fontWeight: 400,
                            color: 'var(--color-brown)',
                            textDecoration: 'none',
                            transition: 'color 0.3s ease, text-decoration 0.3s ease',
                          }}
                          onMouseEnter={(e) => {
                            e.currentTarget.style.color = 'var(--color-charcoal)';
                            e.currentTarget.style.textDecoration = 'underline';
                          }}
                          onMouseLeave={(e) => {
                            e.currentTarget.style.color = 'var(--color-brown)';
                            e.currentTarget.style.textDecoration = 'none';
                          }}
                        >
                          GitHub ↗
                        </a>
                      )}
                      {job.links.demo && (
                        <a
                          href={job.links.demo}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`${job.title} live demo (opens in new tab)`}
                          className="motion-subtle text-sm"
                          style={{
                            fontFamily: 'var(--font-poppins)',
                            fontWeight: 400,
                            color: 'var(--color-brown)',
                            textDecoration: 'none',
                            transition: 'color 0.3s ease, text-decoration 0.3s ease',
                          }}
                          onMouseEnter={(e) => {
                            e.currentTarget.style.color = 'var(--color-charcoal)';
                            e.currentTarget.style.textDecoration = 'underline';
                          }}
                          onMouseLeave={(e) => {
                            e.currentTarget.style.color = 'var(--color-brown)';
                            e.currentTarget.style.textDecoration = 'none';
                          }}
                        >
                          Live demo ↗
                        </a>
                      )}
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
