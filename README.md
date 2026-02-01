# Restaurant Management System

A modern, full-featured restaurant management web application built with Next.js.

## Features

### Multi-Branch Support
- Manage multiple restaurant locations
- Branch-specific data and operations
- Centralized administration

### Role-Based Access Control
- **Admin**: Full system access
- **Manager**: Orders, HR, reports, menu management
- **Chef**: View and manage kitchen orders
- **Waiter**: Take orders, QR ordering
- **Delivery**: Delivery management
- **Security**: Basic dashboard access
- **Customer**: QR code ordering

### Core Modules

#### Orders Management
- Real-time order tracking
- Status updates (pending, preparing, ready, delivered)
- Table management
- Order history and invoices

#### HR System
- Employee management
- Attendance tracking
- Payroll management (coming soon)
- Role assignment

#### QR Ordering
- Customer self-service ordering
- Digital menu
- Real-time cart management
- Table-based ordering

#### Dashboard & Reports
- Real-time statistics
- Sales analytics
- Employee performance
- Revenue tracking
- Custom report generation

## Tech Stack

- **Framework**: Next.js 14+ (App Router)
- **Styling**: CSS Modules
- **State**: React Hooks
- **Auth**: Role-based permissions (mock implementation)

## Getting Started

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

Open [http://localhost:3000](http://localhost:3000) to view the application.

## Project Structure

```
├── app/                    # Next.js app directory
│   ├── dashboard/         # Dashboard page
│   ├── orders/            # Orders management
│   ├── menu/              # Menu management
│   ├── hr/                # HR system
│   ├── qr-order/          # QR ordering
│   └── reports/           # Reports & analytics
├── components/
│   ├── Layout/            # Layout components (Sidebar, Header)
│   └── UI/                # Reusable UI components
├── lib/
│   ├── auth.js            # Authentication & permissions
│   └── data.js            # Mock data store
└── public/                # Static assets
```

## Architecture

### Modular Design
- Reusable UI components (Button, Card, Table, Badge)
- Consistent styling with CSS variables
- Clean separation of concerns

### Role-Based Rendering
- Permission-based navigation
- Dynamic UI based on user role
- Secure route access

### Scalable Structure
- Easy to add new modules
- Component-based architecture
- Mock data ready for API integration

## Next Steps

1. **Backend Integration**: Replace mock data with real API calls
2. **Authentication**: Implement proper auth (NextAuth.js, Clerk, etc.)
3. **Database**: Add PostgreSQL/MongoDB for data persistence
4. **Real-time Updates**: WebSocket for live order updates
5. **Payment Integration**: Stripe/PayPal for transactions
6. **Mobile App**: React Native companion app
7. **Advanced Analytics**: Charts and visualizations
8. **Notifications**: Push notifications for orders

## Demo Users

The application includes demo users for testing:
- Admin User (full access)
- Manager John (management features)
- Chef Mike (kitchen orders)
- Waiter Sarah (order taking)
- Customer (QR ordering)

## License

MIT
