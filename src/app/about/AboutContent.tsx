'use client'

import { motion } from 'framer-motion'
import { Briefcase, GraduationCap, Code, Code2, Layout, Server, Wrench } from 'lucide-react'

import { siteConfig } from '@/config/site'
import {
  skills,
  skillCategories,
  categoryOrder,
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
} from '@/components/ui-primitives'

const experience = [
  {
    title: 'Senior Developer',
    company: 'Tech Company',
    period: '2021 - Present',
    description:
      'Leading development of web applications using React and TypeScript. Mentoring junior developers and establishing best practices.',
  },
  {
    title: 'Full Stack Developer',
    company: 'Startup Inc',
    period: '2019 - 2021',
    description:
      'Built and maintained full-stack applications. Worked closely with product team to deliver features on time.',
  },
  {
    title: 'Junior Developer',
    company: 'Agency Co',
    period: '2017 - 2019',
    description:
      'Developed responsive websites for clients. Gained experience with various CMS platforms and frontend frameworks.',
  },
]

const education = [
  {
    degree: 'B.S. Computer Science',
    school: 'University Name',
    period: '2013 - 2017',
  },
]

const categoryIcons: Record<SkillCategory, React.ReactNode> = {
  languages: <Code2 className="h-4 w-4" />,
  frontend: <Layout className="h-4 w-4" />,
  backend: <Server className="h-4 w-4" />,
  tools: <Wrench className="h-4 w-4" />,
}

export function AboutContent() {
  return (
    <Container className="py-16 sm:py-24">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="mb-16"
      >
        <Heading as="h1" className="mb-4">
          About Me
        </Heading>
        <Text variant="lead" className="max-w-2xl">
          I&apos;m {siteConfig.name}, a {siteConfig.title.toLowerCase()} based
          in Atlanta.
        </Text>
      </motion.div>

      {/* Bio Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="mb-16 grid gap-8 lg:grid-cols-3"
      >
        <div className="lg:col-span-2">
          <Heading as="h2" className="mb-4">
            Background
          </Heading>
          <div className="space-y-4">
            <Text>
              I&apos;m a passionate developer with a love for creating elegant
              solutions to complex problems. My journey in tech started when I
              built my first website in high school, and I&apos;ve been hooked
              ever since.
            </Text>
            <Text>
              Over the years, I&apos;ve worked with startups and established
              companies, helping them build products that users love. I believe
              in writing clean, maintainable code and always staying curious
              about new technologies.
            </Text>
            <Text>
              When I&apos;m not coding, you can find me reading tech blogs,
              contributing to open source, or exploring the outdoors. I&apos;m
              always open to discussing new opportunities and interesting
              projects.
            </Text>
          </div>
        </div>
        <div className="flex justify-center lg:justify-end">
          <div className="h-64 w-64 rounded-2xl bg-muted" />
        </div>
      </motion.div>

      {/* Skills Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="mb-16"
      >
        <div className="mb-6 flex items-center gap-2">
          <Code className="h-5 w-5" />
          <Heading as="h2">Skills</Heading>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {categoryOrder.map((categoryKey) => {
            const category = skillCategories[categoryKey]
            const categorySkills = skills[categoryKey]

            return (
              <div key={categoryKey}>
                <div className="mb-3 flex items-center gap-2">
                  <span className="text-muted-foreground">{categoryIcons[categoryKey]}</span>
                  <Text className="font-semibold">{category.label}</Text>
                </div>
                <div className="flex flex-wrap gap-2">
                  {categorySkills.map((skill) => (
                    <Badge key={skill} colorClass={category.color} icon={getSkillIcon(skill)}>
                      {skill}
                    </Badge>
                  ))}
                </div>
              </div>
            )
          })}
        </div>
      </motion.div>

      {/* Experience Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="mb-16"
      >
        <div className="mb-6 flex items-center gap-2">
          <Briefcase className="h-5 w-5" />
          <Heading as="h2">Experience</Heading>
        </div>
        <div className="space-y-6">
          {experience.map((job, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card>
                <CardHeader>
                  <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
                    <div>
                      <CardTitle>{job.title}</CardTitle>
                      <CardDescription>{job.company}</CardDescription>
                    </div>
                    <Badge variant="outline">{job.period}</Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <Text variant="small">{job.description}</Text>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Education Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        <div className="mb-6 flex items-center gap-2">
          <GraduationCap className="h-5 w-5" />
          <Heading as="h2">Education</Heading>
        </div>
        <div className="space-y-4">
          {education.map((edu, index) => (
            <Card key={index}>
              <CardHeader>
                <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
                  <div>
                    <CardTitle>{edu.degree}</CardTitle>
                    <CardDescription>{edu.school}</CardDescription>
                  </div>
                  <Badge variant="outline">{edu.period}</Badge>
                </div>
              </CardHeader>
            </Card>
          ))}
        </div>
      </motion.div>
    </Container>
  )
}
