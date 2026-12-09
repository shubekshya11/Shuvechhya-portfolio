'use client';

import React from 'react';
import { SectionNumber } from './ui/SectionNumber';
import { ProjectCard } from './ProjectCard';
import { projects } from '@/data/projects';

export function SelectedWork() {
  const clientProjects = projects.filter((p) => p.projectCategory === 'client');
  const featuredProjects = projects.filter((p) => p.projectCategory === 'featured');

  return (
    <section
      id="work"
      className="w-full py-16 md:py-24 lg:py-32"
      style={{
        borderTop: '1px solid var(--color-stone)',
      }}
    >
      <div className="px-6 md:px-12 lg:px-16">
        {/* Client Work Section */}
        <div className="mb-20 md:mb-28">
          <div className="mb-12 md:mb-16">
            <SectionNumber number={2} className="mb-4" />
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
              Client Work
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
            {clientProjects.map((project, index) => (
              <div key={project.id}>
                <ProjectCard project={project} index={index} />
              </div>
            ))}
          </div>
        </div>

        {/* Featured Projects Section */}
        <div>
          <div className="mb-12 md:mb-16">
            <SectionNumber number={3} className="mb-4" />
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
              Featured Projects
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
            {featuredProjects.map((project, index) => (
              <div key={project.id}>
                <ProjectCard project={project} index={index} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
