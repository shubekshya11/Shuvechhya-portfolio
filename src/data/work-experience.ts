import type { WorkExperience } from '@/types/design-system';

export const workExperience: WorkExperience[] = [
  {
    id: 1,
    title: 'Freelance Web Developer',
    date: '2026 — Present',
    company: 'Client Projects',
    description: [
      'Developed responsive websites based on client requirements.',
      'Implemented frontend interfaces and website functionality using Next.js and React.',
      'Worked with clients to understand requirements and incorporate feedback.',
      'Handled website updates, improvements, and deployment-related tasks.',
    ],
    clients: [
      {
        name: 'Trinova',
        links: {
          demo: 'https://www.trinovaeducation.com.np/',
        },
      },
      {
        name: 'Guideway NEMT',
        links: {
          demo: 'https://guidewaymedicaltransportation.vercel.app/',
        },
      },
    ],
  },
  {
    id: 2,
    title: 'Full-Stack Development Intern',
    date: 'August 2025 — January 2026',
    company: 'Sakchha Technology Pvt. Ltd. · Lalitpur, Nepal',
    description: [
      'Developed web application features using React, Next.js, TypeScript, and Node.js.',
      'Built reusable UI components and integrated REST APIs.',
      'Worked with authentication, PostgreSQL, and backend services.',
      'Debugged issues and implemented updates based on project requirements.',
      'Used Git and Bitbucket for version control and collaboration.',
    ],
  },
];
