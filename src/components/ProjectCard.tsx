'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import type { Project } from '@/data/projects';

interface ProjectCardProps {
  project: Project;
  index: number;
}

export function ProjectCard({ project, index }: ProjectCardProps) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <article
      className="group motion-subtle"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      style={{
        opacity: 0,
        animation: `fadeInUp 0.8s cubic-bezier(0.4, 0, 0.2, 1) forwards ${index * 0.1}s`,
      }}
    >
      <div className="block h-full">
        <div
          className="relative overflow-hidden"
          style={{
            border: '1px solid var(--color-stone)',
            borderRadius: '4px',
            marginBottom: '0.75rem',
            backgroundColor: 'var(--color-stone)',
          }}
        >
          <div
            className="relative aspect-[16/9] w-full"
            style={{
              transform: isHovered ? 'scale(1.02)' : 'scale(1)',
              transition: 'transform 0.5s cubic-bezier(0.4, 0, 0.2, 1)',
            }}
          >
            <Image
              src={project.image}
              alt={`${project.title} project screenshot`}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 600px"
              quality={95}
            />
          </div>
        </div>

        <div className="space-y-2">
          <span
            className="typography-caption"
            style={{
              fontFamily: 'var(--font-poppins)',
              fontSize: '0.7rem',
              fontWeight: 400,
              lineHeight: '1.5',
              letterSpacing: '0.05em',
              textTransform: 'uppercase',
              color: 'var(--color-brown)',
            }}
          >
            {project.category}
          </span>

          <h3
            className="text-lg sm:text-xl md:text-2xl"
            style={{
              fontFamily: 'var(--font-dm-serif-display)',
              fontWeight: 400,
              color: 'var(--color-charcoal)',
              letterSpacing: '-0.01em',
              lineHeight: '1.2',
            }}
          >
            {project.title}
          </h3>

          <p
            className="text-xs sm:text-sm md:text-base"
            style={{
              fontFamily: 'var(--font-poppins)',
              fontWeight: 400,
              color: 'var(--color-charcoal)',
              lineHeight: '1.6',
              letterSpacing: '0.005em',
            }}
          >
            {project.description}
          </p>

          <div className="flex flex-wrap gap-1.5 pt-1">
            {project.technologies.map((tech) => (
              <span
                key={tech}
                className="typography-caption"
                style={{
                  fontFamily: 'var(--font-poppins)',
                  fontSize: '0.7rem',
                  fontWeight: 400,
                  lineHeight: '1.5',
                  letterSpacing: '0.05em',
                  color: 'var(--color-brown)',
                  padding: '0.2rem 0.4rem',
                  border: '1px solid var(--color-stone)',
                  borderRadius: '2px',
                }}
              >
                {tech}
              </span>
            ))}
          </div>

          <div className="pt-1 flex flex-wrap gap-3">
            {project.githubLink && (
              <a
                href={project.githubLink}
                target="_blank"
                rel="noopener noreferrer"
                className="motion-subtle"
                style={{
                  color: 'var(--color-brown)',
                  textDecoration: 'underline',
                  textUnderlineOffset: '3px',
                  textDecorationThickness: '1px',
                  fontFamily: 'var(--font-poppins)',
                  fontSize: '0.875rem',
                  fontWeight: 500,
                  transition: 'color 0.3s ease',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.color = 'var(--color-charcoal)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.color = 'var(--color-brown)';
                }}
              >
                Code
              </a>
            )}
            {project.liveDemoLink && (
              <a
                href={project.liveDemoLink}
                target="_blank"
                rel="noopener noreferrer"
                className="motion-subtle"
                style={{
                  color: 'var(--color-brown)',
                  textDecoration: 'underline',
                  textUnderlineOffset: '3px',
                  textDecorationThickness: '1px',
                  fontFamily: 'var(--font-poppins)',
                  fontSize: '0.875rem',
                  fontWeight: 500,
                  transition: 'color 0.3s ease',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.color = 'var(--color-charcoal)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.color = 'var(--color-brown)';
                }}
              >
                Demo
              </a>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}
