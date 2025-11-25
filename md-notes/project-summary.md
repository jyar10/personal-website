# Personal Website - Project Summary

## Tech Stack

- **Next.js 16** (App Router)
- **React 19** + **TypeScript**
- **Tailwind CSS v4**
- **Framer Motion** (animations)
- **Lucide React** (icons)
- **Vercel Analytics**

---

## Project Structure

```
src/
├── app/                    # Next.js App Router pages
│   ├── layout.tsx          # Root layout (Header, Footer, fonts)
│   ├── page.tsx            # Home page
│   ├── about/              # About page
│   ├── projects/           # Projects listing + [slug] detail
│   └── contact/            # Contact page
├── components/
│   ├── common/             # Header, Footer, ThemeToggle, SocialLinks
│   ├── sections/           # Page sections (Hero, Skills, FeaturedProjects, etc.)
│   └── ui-primitives/      # Reusable UI (Button, Card, Badge, etc.)
├── config/
│   └── site.ts             # Site config (name, links, nav, SEO)
├── data/
│   └── projects.ts         # Project data + helper functions
├── lib/
│   ├── hooks/              # Custom React hooks
│   ├── seo/                # SEO metadata helpers
│   └── utils/              # Utility functions (cn)
└── types/                  # TypeScript definitions
```

---

## React Patterns Used

### State Management

| Pattern         | Usage                                          |
| --------------- | ---------------------------------------------- |
| `useState`      | Mobile menu toggle, form inputs, theme state   |
| `useRef`        | Canvas refs, scroll containers, animation refs |
| No global state | Props + config file for shared data            |

### Hooks Used

**Built-in:**

- `useState` - Local component state
- `useEffect` - Side effects (theme init, canvas animation)
- `useRef` - DOM references, mutable values
- `forwardRef` - Button component for ref forwarding

**Next.js:**

- `usePathname` - Active nav link highlighting

**Framer Motion:**

- `useScroll` - Track scroll progress (0-1)
- `useSpring` - Smooth spring animations
- `useInView` - Trigger animations when element enters viewport

**Custom Hooks (in `lib/hooks/`):**

- `useMediaQuery(query)` - Check if media query matches
- `useIsMobile()` / `useIsTablet()` / `useIsDesktop()` - Breakpoint helpers
- `useScrollPosition()` - Get current scroll x/y
- `useScrollDirection()` - Detect up/down scroll
- `useScrolledPast(threshold)` - Check if scrolled past point

---

## Key Components

### UI Primitives (`components/ui-primitives/`)

| Component   | Props                        | Notes                                              |
| ----------- | ---------------------------- | -------------------------------------------------- |
| `Button`    | `variant`, `size`, `asChild` | Primary/secondary/ghost/outline variants           |
| `Container` | `size`                       | Max-width wrapper (sm/md/lg/xl/full)               |
| `Heading`   | `as`                         | h1-h4 with preset styles                           |
| `Text`      | `variant`                    | body/lead/small/muted                              |
| `Card`      | `hover`                      | Card + CardHeader/Title/Description/Content/Footer |
| `Badge`     | `variant`                    | default/secondary/outline                          |

### Animation Components

| Component                          | Purpose                                          |
| ---------------------------------- | ------------------------------------------------ |
| `ParticleBackground`               | Interactive canvas with mouse-reactive particles |
| `TextRevealWords`                  | Animate text word-by-word                        |
| `TextRevealChars`                  | Animate text character-by-character              |
| `TextTypewriter`                   | Typewriter effect with cursor                    |
| `TextBlurReveal`                   | Blur-to-clear reveal                             |
| `ScrollProgress`                   | Horizontal scroll progress bar                   |
| `AnimatedSection`                  | Scroll-triggered section animations              |
| `StaggerContainer` / `StaggerItem` | Staggered children animations                    |

---

## Animation Techniques

### Framer Motion Basics

```tsx
// Simple animation
<motion.div
  initial={{ opacity: 0, y: 20 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.5 }}
/>

// Scroll-triggered
const ref = useRef(null)
const isInView = useInView(ref, { once: true })
<motion.div
  ref={ref}
  initial={{ opacity: 0 }}
  animate={isInView ? { opacity: 1 } : { opacity: 0 }}
/>

// Scroll progress
const { scrollYProgress } = useScroll()
const scaleX = useSpring(scrollYProgress)
<motion.div style={{ scaleX }} />

// Stagger children
<motion.div
  initial="hidden"
  animate="visible"
  variants={{ visible: { transition: { staggerChildren: 0.1 } } }}
>
  <motion.div variants={{ hidden: { opacity: 0 }, visible: { opacity: 1 } }} />
</motion.div>
```

---

## Styling Approach

### Tailwind CSS Variables (in `globals.css`)

```css
:root {
  --background: #ffffff;
  --foreground: #0a0a0a;
  --muted: #f5f5f5;
  --muted-foreground: #737373;
  /* ... etc */
}
.dark {
  --background: #0a0a0a;
  /* ... inverted colors */
}
```

### Class Name Utility

```tsx
// lib/utils/cn.ts - merges classes with conflict resolution
import { clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs) {
  return twMerge(clsx(inputs))
}

// Usage
;<div
  className={cn('base-class', conditional && 'conditional-class', className)}
/>
```

---

## Dark Mode Implementation

1. **CSS Variables** - Colors defined in `:root` and `.dark`
2. **Toggle Component** - Adds/removes `.dark` class on `<html>`
3. **Persistence** - Stores preference in `localStorage`
4. **System Preference** - Falls back to `prefers-color-scheme`

```tsx
// ThemeToggle.tsx (simplified)
const toggleTheme = () => {
  const newTheme = theme === 'light' ? 'dark' : 'light'
  localStorage.setItem('theme', newTheme)
  document.documentElement.classList.toggle('dark', newTheme === 'dark')
}
```

---

## SEO Setup

### Root Layout Metadata

```tsx
export const metadata: Metadata = {
  title: { default: 'Name | Title', template: '%s | Name' },
  description: '...',
  openGraph: {
    /* og tags */
  },
  twitter: {
    /* twitter cards */
  },
  robots: { index: true, follow: true },
}
```

### Per-Page Metadata

```tsx
// In page.tsx
export const metadata: Metadata = {
  title: 'About', // becomes "About | Name"
  description: '...',
}
```

---

## File Naming Conventions

| Pattern        | Example                             | Purpose                           |
| -------------- | ----------------------------------- | --------------------------------- |
| `page.tsx`     | `app/about/page.tsx`                | Route page (server component)     |
| `*Content.tsx` | `AboutContent.tsx`                  | Client component for page content |
| `[slug]`       | `projects/[slug]/`                  | Dynamic route                     |
| `index.ts`     | `components/ui-primitives/index.ts` | Barrel export                     |

---

## Key Patterns

### Server vs Client Components

```tsx
// Server (default) - no 'use client'
// Can use: async/await, direct DB access, metadata export

// Client - add 'use client' at top
// Can use: useState, useEffect, event handlers, browser APIs
```

### asChild Pattern (for Button as Link)

```tsx
// Button accepts asChild to render children with button styles
<Button asChild>
  <Link href="/projects">View Projects</Link>
</Button>
```

### Barrel Exports

```tsx
// components/ui-primitives/index.ts
export { Button } from './Button'
export { Card, CardHeader, ... } from './Card'

// Usage
import { Button, Card } from '@/components/ui-primitives'
```

---

## Quick Reference

| Task                | Location                                      |
| ------------------- | --------------------------------------------- |
| Add navigation link | `src/config/site.ts` → `navigation` array     |
| Add new project     | `src/data/projects.ts` → `projects` array     |
| Change colors       | `src/app/globals.css` → CSS variables         |
| Add new page        | Create `src/app/[route]/page.tsx`             |
| Add new component   | Create in appropriate `components/` subfolder |
