import type { PortfolioSkill } from '../../portfolio-skills';

interface PortfolioProject {
  name: string;
  description: string;
  screenshot: {
    src: string;
    alt: string;
    width: number;
    height: number;
  };
  technologies: readonly PortfolioSkill[];
}

export const REFERENCE_PROJECTS: readonly PortfolioProject[] = [
  {
    name: 'Guard App',
    description: 'An admin dashboard for scheduling guards and tracking their status.',
    screenshot: {
      src: 'projects/guard-app.webp',
      alt: 'Guard App dashboard with a guard roster and a map of monitored locations',
      width: 1901,
      height: 915,
    },
    technologies: [
      'React', 'TypeScript', 'Tailwind CSS', 'Python', 'FastAPI', 'REST APIs', 'MySQL', 'Firebase',
    ],
  },
  {
    name: 'Punchbowl',
    description: 'A web app for creating and sending digital invitations and greeting cards.',
    screenshot: {
      src: 'projects/punchbowl.webp',
      alt: 'Punchbowl homepage with invitation categories and a search box',
      width: 1904,
      height: 838,
    },
    technologies: [
      'Angular', 'TypeScript', 'Node.js', 'NestJS', 'MySQL', 'RabbitMQ', 'Third-party integrations',
    ],
  },
  {
    name: 'Drilling Studio',
    description: 'A tool for tracking drilling progress and sending daily and final reports.',
    screenshot: {
      src: 'projects/drilling-studio.webp',
      alt: 'Drilling Studio dashboard with trajectory settings and a line chart',
      width: 1902,
      height: 920,
    },
    technologies: [
      'Angular', 'TypeScript', 'Tailwind CSS', 'Python', 'Django', 'MongoDB', 'Database design',
    ],
  },
  {
    name: 'Fitocracy',
    description: 'A fitness web app that helps users train with coaches.',
    screenshot: {
      src: 'projects/fitocracy.webp',
      alt: 'Fitocracy homepage with a fitness coaching banner',
      width: 1903,
      height: 832,
    },
    technologies: ['Vue.js', 'TypeScript', 'JavaScript', 'Tailwind CSS', 'Spring Boot', 'MongoDB'],
  },
  {
    name: 'AppsNinjas',
    description: 'A website for a business that offers mobile app development services.',
    screenshot: {
      src: 'projects/appsninjas.webp',
      alt: 'AppsNinjas app generator page showing available modules',
      width: 1899,
      height: 918,
    },
    technologies: ['React', 'Next.js', 'TypeScript', 'Python', 'Flask', 'MySQL'],
  },
];
