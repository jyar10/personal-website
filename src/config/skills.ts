export type SkillCategory = 'languages' | 'frontend' | 'backend' | 'tools'

export const skillCategories: Record<SkillCategory, { label: string; color: string }> = {
  languages: {
    label: 'Languages',
    color: 'bg-green-500/10 text-green-600 dark:text-green-400 border-green-500/20',
  },
  frontend: {
    label: 'Frontend',
    color: 'bg-blue-500/10 text-blue-600 dark:text-blue-400 border-blue-500/20',
  },
  backend: {
    label: 'Backend',
    color: 'bg-purple-500/10 text-purple-600 dark:text-purple-400 border-purple-500/20',
  },
  tools: {
    label: 'Tools',
    color: 'bg-red-500/10 text-red-600 dark:text-red-400 border-red-500/20',
  },
}

// Category order for consistent display
export const categoryOrder: SkillCategory[] = ['languages', 'frontend', 'backend', 'tools']

// Map each skill to its category
export const skillToCategory: Record<string, SkillCategory> = {
  // Languages
  TypeScript: 'languages',
  JavaScript: 'languages',
  Python: 'languages',
  SQL: 'languages',
  HTML: 'languages',
  CSS: 'languages',

  // Frontend
  React: 'frontend',
  'Next.js': 'frontend',
  'Tailwind CSS': 'frontend',
  'Framer Motion': 'frontend',
  Redux: 'frontend',
  Vue: 'frontend',
  Angular: 'frontend',
  PWA: 'frontend',

  // Backend
  'Node.js': 'backend',
  Express: 'backend',
  PostgreSQL: 'backend',
  Prisma: 'backend',
  'REST APIs': 'backend',
  GraphQL: 'backend',
  MongoDB: 'backend',
  Redis: 'backend',
  Stripe: 'backend',
  WebSockets: 'backend',
  Workbox: 'backend',

  // Tools
  Git: 'tools',
  'VS Code': 'tools',
  Docker: 'tools',
  Vercel: 'tools',
  Figma: 'tools',
  AWS: 'tools',
  CLI: 'tools',
  'Open Source': 'tools',
  'D3.js': 'tools',
}

export const skills: Record<SkillCategory, string[]> = {
  languages: ['TypeScript', 'JavaScript', 'Python', 'SQL'],
  frontend: ['React', 'Next.js', 'Tailwind CSS', 'Framer Motion'],
  backend: ['Node.js', 'Express', 'PostgreSQL', 'Prisma', 'Redis'],
  tools: ['Git', 'Docker', 'AWS', 'Vercel', 'Figma'],
}

export function getSkillColor(skill: string): string {
  const category = skillToCategory[skill]
  if (category) {
    return skillCategories[category].color
  }
  // Default color for unknown skills
  return 'bg-secondary text-secondary-foreground border-border'
}

// Sort tags by category order (languages, frontend, backend, tools)
export function sortTagsByCategory(tags: string[]): string[] {
  return [...tags].sort((a, b) => {
    const categoryA = skillToCategory[a]
    const categoryB = skillToCategory[b]
    const indexA = categoryA ? categoryOrder.indexOf(categoryA) : categoryOrder.length
    const indexB = categoryB ? categoryOrder.indexOf(categoryB) : categoryOrder.length
    return indexA - indexB
  })
}
