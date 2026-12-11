'use client';

import React from 'react';
import { SectionNumber } from './ui/SectionNumber';
import { FaReact, FaNode } from 'react-icons/fa';
import {
  SiNextdotjs,
  SiPostgresql,
  SiTailwindcss,
  SiMysql,
  SiExpress,
  SiTypescript,
  SiJavascript,
  SiHtml5,
  SiCss,
} from 'react-icons/si';

interface Skill {
  name: string;
  icon: React.ReactNode;
  color: string;
}

const skills: Skill[] = [
  { name: 'React.js', icon: <FaReact />, color: '#61DAFB' },
  { name: 'Node.js', icon: <FaNode />, color: '#5FA04E' },
  { name: 'Next.js', icon: <SiNextdotjs />, color: '#000000' },
  { name: 'PostgreSQL', icon: <SiPostgresql />, color: '#4169E1' },
  { name: 'Tailwind CSS', icon: <SiTailwindcss />, color: '#06B6D4' },
  { name: 'MySQL', icon: <SiMysql />, color: '#4479A1' },
  { name: 'Express.js', icon: <SiExpress />, color: '#000000' },
  { name: 'TypeScript', icon: <SiTypescript />, color: '#3178C6' },
  { name: 'JavaScript', icon: <SiJavascript />, color: '#F7DF1E' },
  { name: 'HTML', icon: <SiHtml5 />, color: '#E34F26' },
  { name: 'CSS', icon: <SiCss />, color: '#1572B6' },
];

/**
 * Skills and Technologies section with logo grid.
 */
export function Skills() {
  return (
    <section
      className="block w-full min-w-0 pt-16 md:pt-24 pb-8 md:pb-12"
      style={{
        borderTop: '1px solid var(--color-stone)',
      }}
    >
      <div className="grid grid-cols-1 md:grid-cols-[14rem_1fr] gap-8 md:gap-12">
        {/* Left Label Column */}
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
            Skills
          </span>
        </div>

        {/* Right Content Column */}
        <div className="w-full min-w-0">
          <h2
            className="mb-8 md:mb-12 text-2xl sm:text-3xl md:text-4xl"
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

          {/* Skills Grid */}
          <ul className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4 md:gap-6">
            {skills.map((skill, index) => (
              <li
                key={skill.name}
                className="motion-subtle flex flex-col items-center justify-center gap-3 rounded-lg border border-stone-300/60 px-3 py-4 text-center"
                style={{
                  opacity: 0,
                  animation: `fadeInUp 0.8s cubic-bezier(0.4, 0, 0.2, 1) forwards ${index * 0.05}s`,
                  borderColor: 'var(--color-stone)',
                  backgroundColor: 'var(--color-cream)',
                  transition: 'border-color 0.3s ease, transform 0.3s ease',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = 'var(--color-brown)';
                  e.currentTarget.style.transform = 'translateY(-4px)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = 'var(--color-stone)';
                  e.currentTarget.style.transform = 'translateY(0)';
                }}
              >
                <div
                  className="h-12 w-12 object-contain"
                  style={{
                    color: skill.color,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  {skill.icon}
                </div>
                <span
                  className="text-xs sm:text-sm leading-tight"
                  style={{
                    fontFamily: 'var(--font-poppins)',
                    fontWeight: 500,
                    color: 'var(--color-charcoal)',
                  }}
                >
                  {skill.name}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
