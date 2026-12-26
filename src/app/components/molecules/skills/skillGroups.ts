import { Localized } from '../../../models/i18n.model';

export interface Tool {
  readonly name: string;
  /** File name in public/icons/tech/ (Simple Icons, CC0). Tools without a published icon show only their name. */
  readonly icon?: string;
}

export interface SkillGroup {
  readonly name: Localized;
  readonly tools: readonly Tool[];
}

export const SKILL_GROUPS: readonly SkillGroup[] = [
  {
    name: { en: 'Backend', es: 'Backend' },
    tools: [
      { name: 'Go', icon: 'go' },
      { name: 'Node.js', icon: 'nodedotjs' },
      { name: 'Python', icon: 'python' },
      { name: 'PostgreSQL', icon: 'postgresql' },
      { name: 'RabbitMQ', icon: 'rabbitmq' },
    ],
  },
  {
    name: { en: 'Cloud & DevOps', es: 'Nube y DevOps' },
    tools: [
      { name: 'AWS' },
      { name: 'Azure' },
      { name: 'Docker', icon: 'docker' },
      { name: 'Nginx', icon: 'nginx' },
      { name: 'CI/CD' },
    ],
  },
  {
    name: { en: 'Frontend', es: 'Frontend' },
    tools: [
      { name: 'Angular', icon: 'angular' },
      { name: 'React', icon: 'react' },
      { name: 'Next.js', icon: 'nextdotjs' },
      { name: 'Tailwind CSS', icon: 'tailwindcss' },
    ],
  },
];
