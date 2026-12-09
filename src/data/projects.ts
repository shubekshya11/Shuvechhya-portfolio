export type ProjectCategory = 'client' | 'featured';

export interface Project {
  id: number;
  title: string;
  category: string;
  description: string;
  technologies: string[];
  image: string;
  projectCategory: ProjectCategory;
  githubLink?: string;
  liveDemoLink?: string;
}

export const projects: Project[] = [
  // Client Work
  {
    id: 1,
    title: 'NEMT',
    category: 'Non-Emergency Medical Transportation',
    description:
      'A professional website for a non-emergency medical transportation service, showcasing services and facilitating customer inquiries.',
    technologies: ['Next.js', 'TypeScript', 'Tailwind CSS'],
    image: '/images/projects/nemt.png',
    projectCategory: 'client',
    githubLink: 'https://github.com/yourusername/nemt',
    liveDemoLink: 'https://guidewaymedicaltransportation.vercel.app/',
  },
  {
    id: 2,
    title: 'Trinova',
    category: 'Business Solutions',
    description:
      'A comprehensive business management platform for streamlining operations and improving productivity.',
    technologies: ['Next.js', 'React', 'PostgreSQL', 'Prisma'],
    image: '/images/projects/trinova.png',
    projectCategory: 'client',
    githubLink: 'https://github.com/yourusername/trinova',
    liveDemoLink: 'https://www.trinovaeducation.com.np/',
  },
  // Featured Projects
  {
    id: 3,
    title: 'WorkRide',
    category: 'Employee Ride-Sharing Platform',
    description:
      'A corporate ride-sharing solution that connects employees for daily commutes, reducing transportation costs and environmental impact.',
    technologies: ['React', 'TypeScript', 'NestJS', 'Prisma', 'PostgreSQL'],
    image: '/images/projects/workride.png',
    projectCategory: 'featured',
    githubLink: 'https://github.com/username/workride',
    liveDemoLink: 'https://work-ride.vercel.app/',
  },
  {
    id: 4,
    title: 'CareerConnect',
    category: 'Job Portal',
    description:
      'A comprehensive job search platform connecting job seekers with employers, featuring advanced filtering and application tracking.',
    technologies: ['Next.js', 'React', 'PostgreSQL'],
    image: '/images/projects/careerconnect.png',
    projectCategory: 'featured',
    githubLink: 'https://github.com/username/careerconnect',
    liveDemoLink: 'https://careerconnect-demo.com',
  },
  {
    id: 5,
    title: 'RealEstatePlatform',
    category: 'Real Estate Management',
    description:
      'A full-featured real estate platform for property listings, agent management, and client communications.',
    technologies: ['Next.js', 'TypeScript', 'PostgreSQL', 'Tailwind CSS'],
    image: '/images/projects/realestate.png',
    projectCategory: 'featured',
    githubLink: 'https://github.com/username/realestate',
    liveDemoLink: 'https://realestate-demo.com',
  },
  {
    id: 6,
    title: 'NovelNest',
    category: 'Book Discovery Platform',
    description:
      'A social reading platform for discovering books, tracking reading progress, and connecting with fellow readers.',
    technologies: ['React', 'Node.js', 'Express.js', 'MongoDB'],
    image: '/images/projects/novelnest.png',
    projectCategory: 'featured',
    githubLink: 'https://github.com/username/novelnest',
    liveDemoLink: 'https://novelnest-demo.com',
  },
];
