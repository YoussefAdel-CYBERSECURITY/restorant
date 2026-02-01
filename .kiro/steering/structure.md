---
inclusion: always
---

# Project Structure

## Directory Organization

```
app/                    # Next.js App Router pages
├── auth/              # Authentication pages (login, register, forgot-password)
├── customer/          # Customer portal with menu, cart, orders, profile
├── admin/             # Admin panel with full system management
├── manager/           # Manager portal for branch operations
├── employee/          # Employee portal for tasks and attendance
├── dashboard/         # Role-based redirect hub
├── layout.js          # Root layout
└── globals.css        # Global styles

components/            # Reusable React components
├── Admin/            # Admin-specific components (AdminSidebar)
├── Customer/         # Customer-specific components (CustomerNav)
├── Employee/         # Employee-specific components (EmployeeSidebar)
├── Manager/          # Manager-specific components (ManagerSidebar)
└── UI/               # Shared UI components (Button, Card, Table, Modal, Badge)

lib/                   # Utility functions and data
├── auth.js           # Authentication logic and role permissions
├── data.js           # Mock data (branches, employees, orders, menu)
└── cartStore.js      # Zustand cart state management

public/               # Static assets
└── images/           # Image files
```

## File Naming Conventions

- **Pages**: `page.js` (Next.js App Router convention)
- **Layouts**: `layout.js` (Next.js convention)
- **Components**: `PascalCase.js` (e.g., `AdminSidebar.js`, `Button.js`)
- **Utilities**: `camelCase.js` (e.g., `auth.js`, `cartStore.js`)
- **Styles**: `*.module.css` for component styles, `*.css` for global styles

## Component Structure Pattern

Each feature typically includes:
```
feature/
├── page.js                 # Main page component
├── feature.module.css      # Scoped styles
└── components/             # Feature-specific components (if needed)
```

## Role-Based Layouts

Each role has its own layout with navigation:
- **Admin**: Sidebar navigation (`app/admin/layout.js`)
- **Manager**: Sidebar navigation (`app/manager/layout.js`)
- **Employee**: Sidebar navigation (`app/employee/layout.js`)
- **Customer**: Top navigation bar (defined in customer pages)

## Import Aliases

Uses `@/` alias for imports (configured in `jsconfig.json`):
```javascript
import { getCurrentUser } from '@/lib/auth';
import Button from '@/components/UI/Button';
```

## Page Organization

- **Auth pages**: Split-screen design with form and slideshow
- **Customer pages**: Dark theme with transparent cards and restaurant imagery
- **Admin pages**: Light theme with analytics cards and charts
- **Employee/Manager pages**: Dashboard-style layouts with role-specific features
