# SuiteCPM Frontend

## Overview

This folder contains the frontend for SuiteCPM, a Next.js 16 application that serves the public marketing website and the admin dashboard. The app is built around content-driven pages, reusable UI components, Redux-based data loading, and animated presentation layers.

## What It Includes

- Public pages for home, about, services, contact, and dynamic service or expertise detail routes.
- Admin pages for login, dashboard, home content, about content, contact content, services, expertise, navigation, footer, media, profile, inquiries, and database backup tools.
- Shared UI components, motion helpers, layout wrappers, and theme utilities.
- Redux slices, thunks, and API wrappers for fetching CMS content from the backend.

## Features

### Public Website

- Animated hero sections and content blocks.
- Services and expertise showcase sections.
- About page with dynamic CMS content.
- Contact page with inquiry form experience.
- Responsive navigation and footer.
- SEO metadata through the root layout.

### Admin Dashboard

- Admin authentication screens.
- Content editing screens for home, about, contact, services, expertise, navigation, and footer.
- Version history drawers and publish workflows.
- Inquiry management screen.
- Database backup and restore screen.
- Media library screen.

### UI and Interaction

- Tailwind CSS 4 for styling.
- shadcn-style component primitives.
- GSAP, Motion, and Lenis for animation and scrolling.
- Toast notifications and confirm dialogs for user feedback.

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 16 |
| UI | React 19 |
| State | Redux Toolkit, React Redux |
| Styling | Tailwind CSS 4 |
| Components | Radix UI, shadcn patterns, Lucide icons |
| Animation | GSAP, Motion, Lenis |
| Forms | React Hook Form, Zod |
| Notifications | Sonner |
| Charts / Visuals | Recharts, D3 helpers |

## Folder Structure

| Path | Purpose |
|---|---|
| `src/app` | Routes, layouts, and page entry points |
| `src/components` | Shared UI and page sections |
| `src/components/admin` | Admin dashboard widgets and editors |
| `src/redux` | API helpers, slices, thunks, selectors |
| `src/hooks` | Custom hooks such as confirm and animation helpers |
| `src/lib` | Shared utilities and API client code |
| `public` | Static assets served by Next.js |

## Requirements

- Node.js 20 or newer.
- npm installed.
- The backend API running and reachable from the browser.
- A MySQL-backed backend database with the expected schema.

## Environment Variables

The frontend expects at least an API base URL in browser-facing code.

| Variable | Purpose |
|---|---|
| `NEXT_PUBLIC_API_URL` | Base URL for backend API requests |

If `NEXT_PUBLIC_API_URL` is not set, some screens fall back to a local development URL.

## How To Run

### Install

```bash
npm install
```

### Development

```bash
npm run dev
```

### Build

```bash
npm run build
```

### Start Production Build

```bash
npm run start
```

### Lint

```bash
npm run lint
```

## Notes For Local Development

1. Start the backend first so the frontend can fetch CMS data.
2. Make sure `NEXT_PUBLIC_API_URL` points to the backend API.
3. Use the admin dashboard to edit content, then publish versions to update the public site.

## Security

- The app uses theme, layout, and route separation to keep public and admin experiences isolated.
- Sensitive state-changing actions are protected by backend auth and CSRF controls.
- Forms should continue to validate input before sending requests.

## Documentation

For a full system breakdown, see the modular docs in the repository root `docs/` folder.
