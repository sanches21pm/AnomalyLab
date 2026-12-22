# AnomalyLab Design System

The original Vite application uses CSS custom properties. The root `data-theme` attribute selects light or dark palette, persisted in Redux.
Tokens: `--accent`, `--surface`, `--border`, spacing levels `--space-1` to `--space-8`, radius levels `--radius-sm` through `--radius-lg`, `--shadow-md`, and system typography. The narrow viewport breakpoint is 720px.

Reusable custom Material UI components: **Button** (radius, weight, color), **Chip** (palette and radius), and **Card** (border, radius, shadow).

The `apps/next-ssg` directory contains a limited existing-dashboard domain migration to Next.js App Router Static Site Generation, not a claim that all Vite pages are server-rendered.

Actual Lighthouse performance and hydration verification must be recorded from a real run.
