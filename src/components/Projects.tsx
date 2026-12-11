'use client';

import React from 'react';
import { ProjectCard } from './ProjectCard';
import { projects } from '@/data/projects';

export function Projects() {
  return (
    <section
      id="projects"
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
            Projects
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
            Selected Projects
          </h2>
        </div>

        {/* Right Column: Projects Grid */}
        <div className="w-full min-w-0">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
            {projects.map((project, index) => (
              <ProjectCard key={project.id} project={project} index={index} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
