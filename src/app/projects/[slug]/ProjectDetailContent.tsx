'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { ArrowLeft, ExternalLink, Github } from 'lucide-react'

import type { Project } from '@/data/projects'
import { getSkillColor, sortTagsByCategory } from '@/config/skills'
import { getSkillIcon } from '@/config/skill-icons'
import {
  Container,
  Heading,
  Badge,
  Button,
  Text,
} from '@/components/ui-primitives'
import { MermaidDiagram } from '@/components/common'

interface ProjectDetailContentProps {
  project: Project
}

export function ProjectDetailContent({ project }: ProjectDetailContentProps) {
  return (
    <Container size="md" className="py-16 sm:py-24">
      {/* Back Link */}
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.3 }}
      >
        <Button variant="ghost" className="mb-8" asChild>
          <Link href="/projects">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Projects
          </Link>
        </Button>
      </motion.div>

      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="mb-8"
      >
        <Heading as="h1" className="mb-4">
          {project.title}
        </Heading>
        <Text variant="lead" className="mb-6">
          {project.description}
        </Text>
        <div className="flex flex-wrap gap-2">
          {sortTagsByCategory(project.tags).map((tag) => (
            <Badge key={tag} colorClass={getSkillColor(tag)} icon={getSkillIcon(tag)}>
              {tag}
            </Badge>
          ))}
        </div>
      </motion.div>

      {/* Links */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="mb-12 flex flex-wrap gap-4"
      >
        {project.github && (
          <Button variant="outline" asChild>
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Github className="mr-2 h-4 w-4" />
              View Code
            </a>
          </Button>
        )}
        {project.demo && (
          <Button asChild>
            <a href={project.demo} target="_blank" rel="noopener noreferrer">
              <ExternalLink className="mr-2 h-4 w-4" />
              Live Demo
            </a>
          </Button>
        )}
      </motion.div>

      {/* Long Description */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.3 }}
        className="space-y-4"
      >
        {project.longDescription.split('\n\n').map((paragraph, index) => {
          if (paragraph.startsWith('## ')) {
            return (
              <h2
                key={index}
                className="mt-8 text-xl font-semibold tracking-tight first:mt-0"
              >
                {paragraph.replace('## ', '')}
              </h2>
            )
          }
          if (paragraph.startsWith('- ')) {
            const items = paragraph.split('\n').filter((line) => line.startsWith('- '))
            return (
              <ul key={index} className="list-disc space-y-1.5 pl-6 text-muted-foreground">
                {items.map((item, i) => (
                  <li key={i} className="leading-relaxed">
                    {item.replace('- ', '')}
                  </li>
                ))}
              </ul>
            )
          }
          return (
            <p key={index} className="leading-relaxed text-muted-foreground">
              {paragraph}
            </p>
          )
        })}
      </motion.div>

      {/* Architecture Diagram */}
      {project.diagram && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="my-12"
        >
          <h2 className="mb-4 text-xl font-bold tracking-tight">
            Architecture
          </h2>
          <MermaidDiagram chart={project.diagram} />
        </motion.div>
      )}

    </Container>
  )
}
