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
  {
    id: 1,
    title: 'WorkRide',
    category: 'Employee Ride-Sharing Platform',
    description:
      'A platform designed to help employees coordinate shared commutes through ride posting, booking, and matching features. Includes user dashboards and ride management functionality.',
    technologies: ['React', 'TypeScript', 'NestJS', 'Prisma', 'PostgreSQL'],
    image: '/images/projects/workride.png',
    projectCategory: 'featured',
    githubLink: 'https://github.com/shubekshya11/WorkRide',
    liveDemoLink: 'https://work-ride.vercel.app/',
  },
  {
    id: 2,
    title: 'CareerConnect',
    category: 'Job Portal Application',
    description:
      'A job portal with job listings, user authentication, applications, and role-based dashboards for job seekers and employers.',
    technologies: ['Next.js', 'React', 'PostgreSQL'],
    image: '/images/projects/careerconnect1.png',
    projectCategory: 'featured',
    githubLink: 'https://github.com/shubekshya11/CareerConnect',
    liveDemoLink: 'https://careerconnect-demo.com',
  },
  {
    id: 3,
    title: 'Guideway NEMT',
    category: 'Non-Emergency Medical Transportation Website',
    description:
      'A responsive business website for a medical transportation provider, presenting services and essential information with a focus on accessibility and user-friendly navigation.',
    technologies: ['Next.js', 'TypeScript', 'Tailwind CSS'],
    image: '/images/projects/nemt.png',
    projectCategory: 'client',
    liveDemoLink: 'https://guidewaymedicaltransportation.vercel.app/',
  },
  {
    id: 4,
    title: 'Educational Consultancy Platform',
    category: 'Full-Stack Client Website',
    description:
      'A full-stack educational consultancy platform developed around client requirements, with responsive pages and database-backed functionality.',
    technologies: ['Next.js', 'React', 'PostgreSQL', 'Prisma'],
    image: '/images/projects/trinova.png',
    projectCategory: 'client',
    liveDemoLink: 'https://www.trinovaeducation.com.np/',
  },
  {
    id: 5,
    title: 'House Price Prediction System',
    category: 'Real Estate Platform',
    description:
      'A platform for house price prediction and property buying. Features include property listings, price prediction models, and search functionality.',
    technologies: ['Django', 'Python', 'PostgreSQL', 'Machine Learning'],
    image: '/images/projects/realestate.png',
    projectCategory: 'featured',
    githubLink: 'https://github.com/shubekshya11/RealEstatePlatform',
    liveDemoLink: 'https://realestate-demo.com',
  },
  {
    id: 6,
    title: 'NovelNest',
    category: 'E-commerce Bookstore',
    description:
      'An e-commerce bookstore with features for browsing books, shopping cart functionality, user authentication, and order management.',
    technologies: ['PHP', 'MySQL', 'HTML', 'CSS', 'JavaScript'],
    image: '/images/projects/novelnest.png',
    projectCategory: 'featured',
    githubLink: 'https://github.com/shubekshya11/NovelNest',
    liveDemoLink: 'https://novelnest-demo.com',
  },
];
