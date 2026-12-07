/**
 * Project data for the Selected Work section.
 */

export interface Project {
  id: number;
  title: string;
  category: string;
  description: string;
  technologies: string[];
  image: string;
  caseStudyLink: string;
  featured?: boolean;
}

export const projects: Project[] = [
  {
    id: 1,
    title: 'WorkRide',
    category: 'Employee Ride-Sharing Platform',
    description:
      'A corporate ride-sharing solution that connects employees for daily commutes, reducing transportation costs and environmental impact.',
    technologies: ['React', 'TypeScript', 'NestJS', 'Prisma', 'PostgreSQL'],
    image: '/images/projects/workride.png',
    caseStudyLink: '#workride',
    featured: true,
  },
  {
    id: 2,
    title: 'CareerConnect',
    category: 'Job Portal',
    description:
      'A comprehensive job search platform connecting job seekers with employers, featuring advanced filtering and application tracking.',
    technologies: ['Next.js', 'React', 'PostgreSQL'],
    image: '/images/projects/careerconnect.png',
    caseStudyLink: '#careerconnect',
  },
  {
    id: 3,
    title: 'Guideway NEMT',
    category: 'Business Website',
    description:
      'A professional website for a non-emergency medical transportation service, showcasing services and facilitating customer inquiries.',
    technologies: ['Next.js', 'TypeScript', 'Tailwind CSS'],
    image: '/images/projects/guideway.png',
    caseStudyLink: '#guideway',
  },
  {
    id: 4,
    title: 'Educational Consultancy Platform',
    category: 'Client Project',
    description:
      'A platform for an educational consultancy to manage student applications, track progress, and communicate with universities.',
    technologies: ['Next.js', 'React', 'PostgreSQL', 'Prisma'],
    image: '/images/projects/consultancy.png',
    caseStudyLink: '#consultancy',
  },
];
