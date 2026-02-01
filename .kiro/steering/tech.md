---
inclusion: always
---

# Tech Stack

## Framework & Libraries

- **Next.js 16.1.0** with App Router (file-based routing)
- **React 19** for UI components
- **CSS Modules** for component-scoped styling
- **Recharts** for data visualization and charts
- **Zustand** for cart state management

## Project Configuration

- **Runtime**: Node.js
- **Package Manager**: npm
- **Config Files**: `next.config.js`, `jsconfig.json`

## Common Commands

```bash
# Development
npm run dev          # Start dev server at http://localhost:3000

# Production
npm run build        # Build for production
npm start            # Start production server

# Code Quality
npm run lint         # Run Next.js linter
```

## Routing

Uses Next.js App Router with:
- File-based routing (`app/` directory)
- Dynamic routes with `[id]` parameters (e.g., `/customer/track/[id]`)
- Nested layouts for role-specific UI
- Client-side navigation with `useRouter` and `usePathname` hooks

## State Management

- **Global Cart**: Zustand store (`lib/cartStore.js`)
- **Authentication**: localStorage (`lib/auth.js`)
- **Component State**: React hooks (useState, useEffect)

## Styling Approach

- CSS Modules with `.module.css` extension
- No global CSS framework (custom styles)
- CSS variables for theming
- Responsive design with media queries

## Data Layer

Currently uses mock data from `lib/data.js` including:
- Branches, employees, orders, menu items
- Attendance records, payroll data
- Ready for API integration (no database yet)
