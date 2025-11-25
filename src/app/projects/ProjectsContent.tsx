'use client'

import { useState } from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { ExternalLink, Github, Code2, Layout, Server, Wrench } from 'lucide-react'

import { projects } from '@/data/projects'
import {
  getSkillColor,
  skillCategories,
  skillToCategory,
  categoryOrder,
  sortTagsByCategory,
  type SkillCategory,
} from '@/config/skills'
import { getSkillIcon } from '@/config/skill-icons'
import {
  Container,
  Heading,
  Text,
  Badge,
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
  Button,
} from '@/components/ui-primitives'

// Get unique tags from projects and group by category
const allTags = Array.from(new Set(projects.flatMap((p) => p.tags)))

const tagsByCategory = {
  languages: allTags.filter((tag) => skillToCategory[tag] === 'languages'),
  frontend: allTags.filter((tag) => skillToCategory[tag] === 'frontend'),
  backend: allTags.filter((tag) => skillToCategory[tag] === 'backend'),
  tools: allTags.filter((tag) => skillToCategory[tag] === 'tools'),
}

const categoryIcons: Record<SkillCategory, React.ReactNode> = {
  languages: <Code2 className="h-4 w-4" />,
  frontend: <Layout className="h-4 w-4" />,
  backend: <Server className="h-4 w-4" />,
  tools: <Wrench className="h-4 w-4" />,
}

export function ProjectsContent() {
  const [selectedTag, setSelectedTag] = useState<string | null>(null)

  const filteredProjects = selectedTag
    ? projects.filter((p) => p.tags.includes(selectedTag))
    : projects

  return (
    <Container className="py-16 sm:py-24">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="mb-12"
      >
        <Heading as="h1" className="mb-4">
          Projects
        </Heading>
        <Text variant="lead" className="max-w-2xl">
          A collection of projects I&apos;ve worked on. Click on a project to
          learn more about it.
        </Text>
      </motion.div>

      {/* Filter Tags - Grouped by Category */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="mb-10 space-y-4"
      >
        {/* All Button */}
        <div className="flex items-center gap-3">
          <span className="w-24 text-sm font-medium text-muted-foreground">
            Filter:
          </span>
          <button
            onClick={() => setSelectedTag(null)}
            className={`rounded-full border px-3 py-1 text-sm font-medium transition-colors ${
              selectedTag === null
                ? 'bg-foreground text-background border-foreground'
                : 'bg-secondary text-secondary-foreground border-border hover:bg-secondary/80'
            }`}
          >
            All
          </button>
        </div>

        {/* Category Sections */}
        {categoryOrder.map((categoryKey) => {
          const category = skillCategories[categoryKey]
          const tags = tagsByCategory[categoryKey]

          if (tags.length === 0) return null

          return (
            <div key={categoryKey} className="flex items-center gap-3">
              <span className="flex w-24 items-center gap-1.5 text-sm font-medium text-muted-foreground">
                {categoryIcons[categoryKey]}
                {category.label}:
              </span>
              <div className="flex flex-wrap gap-2">
                {tags.map((tag) => {
                  const isSelected = selectedTag === tag
                  const icon = getSkillIcon(tag)
                  return (
                    <button
                      key={tag}
                      onClick={() => setSelectedTag(tag)}
                      className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-sm font-medium transition-all ${
                        isSelected
                          ? 'bg-foreground text-background border-foreground'
                          : category.color + ' hover:opacity-80'
                      }`}
                    >
                      {icon}
                      {tag}
                    </button>
                  )
                })}
              </div>
            </div>
          )
        })}
      </motion.div>

      {/* Projects Grid */}
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {filteredProjects.map((project, index) => (
          <motion.div
            key={project.slug}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 + index * 0.05 }}
          >
            <Card hover className="flex h-full flex-col">
              <CardHeader>
                <CardTitle>
                  <Link
                    href={`/projects/${project.slug}`}
                    className="hover:underline"
                  >
                    {project.title}
                  </Link>
                </CardTitle>
                <CardDescription>{project.description}</CardDescription>
              </CardHeader>
              <CardContent className="flex-1">
                <div className="flex flex-wrap gap-1">
                  {sortTagsByCategory(project.tags).map((tag) => (
                    <Badge key={tag} colorClass={getSkillColor(tag)} icon={getSkillIcon(tag)}>
                      {tag}
                    </Badge>
                  ))}
                </div>
              </CardContent>
              <CardFooter className="gap-3">
                {project.github && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-muted-foreground transition-colors hover:text-foreground"
                    aria-label="View on GitHub"
                  >
                    <Github size={18} />
                  </a>
                )}
                {project.demo && (
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-muted-foreground transition-colors hover:text-foreground"
                    aria-label="View demo"
                  >
                    <ExternalLink size={18} />
                  </a>
                )}
                <Button variant="ghost" size="sm" className="ml-auto" asChild>
                  <Link href={`/projects/${project.slug}`}>View Details</Link>
                </Button>
              </CardFooter>
            </Card>
          </motion.div>
        ))}
      </div>

      {filteredProjects.length === 0 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="py-12 text-center"
        >
          <Text variant="muted">No projects found with the selected tag.</Text>
        </motion.div>
      )}
    </Container>
  )
}
