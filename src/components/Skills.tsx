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
      className="w-full py-12 md:py-16 lg:py-24 xl:py-32"
      style={{
        borderTop: '1px solid var(--color-stone)',
      }}
    >
      <div className="px-4 md:px-6 lg:px-12 xl:px-16">
        {/* Section Header */}
        <div className="mb-8 md:mb-12">
          <SectionNumber number={1} className="mb-4" />
          <h2
            className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl"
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
        <ul className="mt-8 md:mt-12 grid auto-rows-fr grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4 md:gap-6">
  {skills.map((skill, index) => (
    <li
      key={skill.name}
      className="motion-subtle flex h-40 min-w-0 flex-col items-center justify-center gap-4 rounded-lg border border-stone-300/60 px-4 text-center md:h-44"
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
        className="flex h-16 w-16 shrink-0 items-center justify-center md:h-20 md:w-20 [&>svg]:h-full [&>svg]:w-full [&>img]:h-full [&>img]:w-full [&>img]:object-contain"
        style={{ color: skill.color }}
      >
        {skill.icon}
      </div>
      <span
        className="text-sm leading-tight"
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
    </section>
  );
}
