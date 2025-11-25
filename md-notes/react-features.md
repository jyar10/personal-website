# React Features + App Usage

## Component Model & Server Boundaries

- Next.js App Router defaults to **React Server Components**; pages like `src/app/page.tsx` are server-rendered shells that compose client sections for SEO/performance.
- Interactive pieces opt into client-side React with `'use client'` (e.g., `src/components/sections/HeroSection.tsx`, `src/components/common/Header.tsx`), keeping event handlers and browser APIs out of the server tree.
- Root layout (`src/app/layout.tsx`) stays server-side to wire fonts/metadata while rendering client children, illustrating React’s ability to mix render targets in one tree.

## Hooks-Driven Interactivity

- Local state with `useState` powers UI toggles: mobile nav (`src/components/common/Header.tsx`), theme/weather controls in the footer (`src/components/common/Footer.tsx`), and the contact form workflow (`src/app/contact/ContactContent.tsx`).
- Effects (`useEffect`) manage browser-only work: scroll listeners and hydration guards in `src/components/ui-primitives/WeatherBackground.tsx`, media queries in `src/lib/hooks/useMediaQuery.ts`, and caching in `src/lib/hooks/useWeather.ts`.
- Memos/refs (`useMemo`, `useRef`) are used for stable animated elements and refs for Lottie/framer-motion integrations (`WeatherBackground`, `ContactContent`), showing React’s hook-based perf tuning.

## Custom Hooks & Data Flow

- `useWeather` (`src/lib/hooks/useWeather.ts`) blends client effects, localStorage caching, and a server-backed fetch to `/api/weather`; it simulates data when offline and normalizes OpenWeather responses into UI-friendly state.
- Scroll/media helpers (`useScrollPosition`, `useMediaQuery` in `src/lib/hooks/`) encapsulate browser APIs, letting components stay declarative while reacting to viewport changes.
- The API route (`src/app/api/weather/route.ts`) keeps the API key server-only and feeds the hook, demonstrating React’s client/server split with fetch on both sides.

## Reusable Primitives & Composition

- `Button` (`src/components/ui-primitives/Button.tsx`) uses `forwardRef` plus an `asChild` slot to share focus styles with `next/link`, a common React pattern for composable primitives.
- Layout primitives (`Container`, `Card`, `Heading`, etc.) are stateless components that lean on props + `cn` merging, highlighting React’s component composition story over global theming.

## Animation & React State

- Framer Motion is wired through React state/hooks: scroll progress bar in `Header` uses `useScroll` + `useSpring`; `HeroSection` gates staggered text reveals; `ContactContent` swaps entire form bodies based on submission state.
- `WeatherBackground` demonstrates React-controlled generative visuals: weather/state determines render branches for clouds/rain/snow, while scroll-based parallax and unit toggles are pure React state updates feeding CSS animations.
