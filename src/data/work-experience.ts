import type { WorkExperience } from '@/types/design-system';

export const workExperience: WorkExperience[] = [
  {
    id: 1,
    title: 'Freelance Web Developer',
    date: '2026 — Present',
    company: 'Client Projects',
    description: [
  'Developed a full-stack platforms using Next.js, React, PostgreSQL, implementing responsive interfaces and database-driven functionality',
  'Translated client requirements into functional, user-friendly web interfaces.',
  'Implemented website features and refined layouts based on client feedback.',
  'Managed website updates, SEO-related improvements, and deployment of client projects.',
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
  'Developed and maintained web application features using React, Next.js, TypeScript, and Node.js.',
  'Built reusable, responsive UI components for consistent application interfaces.',
  'Integrated REST APIs to connect frontend components with backend services.',
  'Worked on authentication, PostgreSQL, and database-driven functionality.',
  'Troubleshot application issues and refined features based on project requirements.',
  'Used Git and Bitbucket for version control and team collaboration.',
],
  },
];
