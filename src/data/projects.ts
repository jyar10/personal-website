export interface Project {
  slug: string
  title: string
  description: string
  longDescription: string
  tags: string[]
  github?: string
  demo?: string
  image?: string
  diagram?: string
  featured: boolean
}

export const projects: Project[] = [
  {
    slug: 'serverless-forms',
    title: 'Serverless Forms',
    description:
      'A self-hosted Formspree alternative built on AWS. Handles form submissions with email notifications and data persistence.',
    longDescription: `
A serverless form backend service that provides an easy way to handle form submissions without managing your own server infrastructure.

## Features
- Simple API endpoint for form submissions
- Email notifications via AWS SES
- Form submission storage in DynamoDB
- CORS support for cross-origin requests
- Spam protection with honeypot fields
- Rate limiting to prevent abuse

## Architecture
Built entirely on AWS serverless services for maximum scalability and minimal operational overhead:
- API Gateway for RESTful endpoints
- Lambda functions for request processing
- SES for transactional email delivery
- DynamoDB for submission storage and analytics

## Why I Built This
After relying on third-party form services and hitting their free tier limits, I decided to build my own solution. This service costs pennies to run and gives me full control over my form data.
    `.trim(),
    tags: ['AWS', 'TypeScript', 'Node.js'],
    github: 'https://github.com',
    featured: true,
    diagram: `
flowchart TD

%% === CLIENT LAYER ===
subgraph Client["User Browser (React / Next.js Website)"]
    F[Contact Form<br>POST /contact]
end


%% === API GATEWAY ===
F -->|HTTPS POST| A[API Gateway<br>Public REST Endpoint<br>CORS Enabled]


%% === LAMBDA FUNCTION ===
A -->|Invoke| B[Lambda Function<br>Validate + Save + Email]


%% === LAMBDA OPERATIONS ===
subgraph LambdaOps["Lambda Operations"]
    B --> C[DynamoDB<br>Store Submission Record]
    B --> D[SES<br>Send Notification Email<br>+ Optional Auto-Reply]
    B --> E[CloudWatch Logs<br>Logging & Metrics]
end

%% OPTIONAL RETRY QUEUES
B -->|On Error| Q[SQS Retry Queue]
Q --> B
B -->|Dead Letter| DLQ[DLQ<br>Dead Letter Queue]


%% OPTIONAL HOSTING (If your site is hosted on AWS)
subgraph Hosting["Static Website Hosting"]
    H[Route 53<br>Custom Domain] --> I[CloudFront CDN]
    I --> J[S3 Bucket<br>Static Site Files]
end
    `,
  },
  {
    slug: 'project-one',
    title: 'Project One',
    description:
      'A full-stack application built with Next.js and PostgreSQL. Features user authentication, real-time updates, and a modern UI.',
    longDescription: `
This project is a comprehensive web application that demonstrates modern full-stack development practices.

## Features
- User authentication with JWT
- Real-time updates using WebSockets
- Responsive design with Tailwind CSS
- Database management with Prisma ORM

## Technical Highlights
Built with performance and scalability in mind, this application uses server-side rendering for optimal SEO and initial load times. The backend API is fully typed with TypeScript, ensuring type safety across the entire stack.
    `.trim(),
    tags: ['Next.js', 'TypeScript', 'PostgreSQL', 'Prisma', 'Tailwind CSS'],
    // github: 'https://github.com',
    // demo: 'https://demo.com',
    featured: true,
  },
  {
    slug: 'project-two',
    title: 'Project Two',
    description:
      'An open-source CLI tool that helps developers automate their workflow and increase productivity.',
    longDescription: `
A command-line interface tool designed to streamline developer workflows and automate repetitive tasks.

## Features
- Project scaffolding with customizable templates
- Automated code generation
- Integration with popular version control systems
- Extensible plugin architecture

## Why I Built This
After spending countless hours on repetitive tasks, I decided to create a tool that would help me and other developers focus on what matters most - writing great code.
    `.trim(),
    tags: ['Node.js', 'TypeScript', 'CLI', 'Open Source'],
    github: 'https://github.com',
    featured: true,
  },
  {
    slug: 'project-three',
    title: 'Project Three',
    description:
      'A mobile-first web application with offline support and push notifications. Built with modern PWA technologies.',
    longDescription: `
A Progressive Web Application that provides a native app-like experience on the web.

## Features
- Offline support with service workers
- Push notifications
- Install prompts for home screen
- Background sync for offline actions

## Technical Implementation
This PWA uses Workbox for service worker management and implements the PRPL pattern for optimal loading performance.
    `.trim(),
    tags: ['React', 'PWA', 'Tailwind CSS', 'Workbox'],
    // github: 'https://github.com',
    // demo: 'https://demo.com',
    featured: true,
  },
  {
    slug: 'project-four',
    title: 'Project Four',
    description:
      'A data visualization dashboard for monitoring application metrics and performance.',
    longDescription: `
A real-time dashboard for monitoring application health and performance metrics.

## Features
- Real-time data updates
- Interactive charts and graphs
- Customizable widgets
- Alert notifications

## Built With
This dashboard leverages D3.js for custom visualizations and integrates with various data sources through a unified API.
    `.trim(),
    tags: ['React', 'D3.js', 'WebSockets', 'TypeScript'],
    // github: 'https://github.com',
    // demo: 'https://demo.com',
    featured: false,
  }
]

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug)
}

export function getFeaturedProjects(): Project[] {
  return projects.filter((p) => p.featured)
}
