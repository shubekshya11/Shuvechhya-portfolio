'use client';

import React from 'react';
import { SectionNumber } from './ui/SectionNumber';
import { ProjectCard } from './ProjectCard';
import { projects } from '@/data/projects';

/**
 * SelectedWork section with asymmetric editorial layout.
 * Featured project displayed prominently with other projects in a varied grid.
 */
export function SelectedWork() {
  const featuredProject = projects.find((p) => p.featured);
  const otherProjects = projects.filter((p) => !p.featured);

  return (
    <section
      id="work"
      className="w-full py-16 md:py-24 lg:py-32"
      style={{
        borderTop: '1px solid var(--color-stone)',
      }}
    >
      <div className="px-6 md:px-12 lg:px-16">
        {/* Section Header */}
        <div className="mb-12 md:mb-16">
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
            Selected Work
          </h2>
        </div>

        {/* Featured Project */}
        {featuredProject && (
          <div className="mb-16 md:mb-24">
            <ProjectCard project={featuredProject} index={0} />
          </div>
        )}

        {/* Other Projects - Asymmetric Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
          {otherProjects.map((project, index) => (
            <div
              key={project.id}
              className={
                index === 0
                  ? 'md:col-span-2 lg:col-span-1'
                  : 'md:col-span-1 lg:col-span-1'
              }
            >
              <ProjectCard project={project} index={index + 1} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
