'use client'

import { motion } from 'framer-motion'
import { Code2, Layout, Server, Wrench } from 'lucide-react'

import {
  Container,
  Heading,
  Text,
  Badge,
  AnimatedSection,
  StaggerContainer,
  StaggerItem,
} from '@/components/ui-primitives'
import {
  skills,
  skillCategories,
  categoryOrder,
  type SkillCategory,
} from '@/config/skills'
import { getSkillIcon } from '@/config/skill-icons'

const categoryIcons: Record<SkillCategory, React.ReactNode> = {
  languages: <Code2 className="h-4 w-4" />,
  frontend: <Layout className="h-4 w-4" />,
  backend: <Server className="h-4 w-4" />,
  tools: <Wrench className="h-4 w-4" />,
}

export function SkillsSection() {
  return (
    <section className="bg-muted/50 py-20 sm:py-24">
      <Container>
        <AnimatedSection animation="fadeUp">
          <Heading as="h2" className="mb-4">
            Skills & Technologies
          </Heading>
          <Text variant="lead" className="mb-10 max-w-2xl">
            Here are some of the technologies I work with regularly.
          </Text>
        </AnimatedSection>

        <StaggerContainer className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {categoryOrder.map((categoryKey) => {
            const category = skillCategories[categoryKey]
            const categorySkills = skills[categoryKey]

            return (
              <StaggerItem key={categoryKey}>
                <div className="mb-3 flex items-center gap-2">
                  <span className="text-muted-foreground">{categoryIcons[categoryKey]}</span>
                  <Text className="font-semibold">{category.label}</Text>
                </div>
                <div className="flex flex-wrap gap-2">
                  {categorySkills.map((skill, skillIndex) => (
                    <motion.div
                      key={skill}
                      initial={{ opacity: 0, scale: 0.8 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{
                        duration: 0.3,
                        delay: skillIndex * 0.05,
                      }}
                      whileHover={{ scale: 1.05 }}
                    >
                      <Badge colorClass={category.color} icon={getSkillIcon(skill)}>
                        {skill}
                      </Badge>
                    </motion.div>
                  ))}
                </div>
              </StaggerItem>
            )
          })}
        </StaggerContainer>
      </Container>
    </section>
  )
}
