import {
  TypeScript,
  JavaScript,
  Python,
  React,
  NextJs,
  TailwindCSS,
  NodeJs,
  ExpressJsLight,
  PostgreSQL,
  Prisma,
  Redis,
  Git,
  Docker,
  AWS,
  VercelDark,
  Figma,
} from 'developer-icons'

// Map skill names to their icons
export const skillIcons: Record<string, React.ReactNode> = {
  // Languages
  TypeScript: <TypeScript className="h-3.5 w-3.5" />,
  JavaScript: <JavaScript className="h-3.5 w-3.5" />,
  Python: <Python className="h-3.5 w-3.5" />,
  SQL: null, // No SQL icon available

  // Frontend
  React: <React className="h-3.5 w-3.5" />,
  'Next.js': <NextJs className="h-3.5 w-3.5" />,
  'Tailwind CSS': <TailwindCSS className="h-3.5 w-3.5" />,
  'Framer Motion': null, // No Framer Motion icon available

  // Backend
  'Node.js': <NodeJs className="h-3.5 w-3.5" />,
  Express: <ExpressJsLight className="h-3.5 w-3.5" />,
  PostgreSQL: <PostgreSQL className="h-3.5 w-3.5" />,
  Prisma: <Prisma className="h-3.5 w-3.5" />,
  Redis: <Redis className="h-3.5 w-3.5" />,

  // Tools
  Git: <Git className="h-3.5 w-3.5" />,
  Docker: <Docker className="h-3.5 w-3.5" />,
  AWS: <AWS className="h-3.5 w-3.5" />,
  Vercel: <VercelDark className="h-3.5 w-3.5" />,
  Figma: <Figma className="h-3.5 w-3.5" />,
}

export function getSkillIcon(skill: string): React.ReactNode {
  return skillIcons[skill] || null
}
