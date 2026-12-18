export const SKILL_GROUPS = [
  {
    title: 'Frontend',
    description: 'Web interfaces, application structure, and styling.',
    skills: ['Angular', 'TypeScript', 'Tailwind CSS', 'React', 'Next.js', 'Vue.js', 'JavaScript'],
  },
  {
    title: 'Backend',
    description: 'Application services and API development.',
    skills: ['Node.js', 'Express', 'NestJS', 'Spring Boot', 'Python', 'FastAPI', 'Django', 'Flask', 'REST APIs'],
  },
  {
    title: 'Data & integrations',
    description: 'Storage, data modeling, and connections between systems.',
    skills: ['MySQL', 'MongoDB', 'Firebase', 'RabbitMQ', 'Database design', 'Third-party integrations'],
  },
  {
    title: 'Engineering workflow',
    description: 'Version control and peer review.',
    skills: ['Git', 'Code review'],
  },
] as const;

export type PortfolioSkill = (typeof SKILL_GROUPS)[number]['skills'][number];
