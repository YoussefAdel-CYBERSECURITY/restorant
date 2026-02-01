---
inclusion: always
---

# Product Overview

Restaurant Management System is a multi-role web application for managing restaurant operations across multiple branches. The system supports four distinct user types with role-based access control.

## User Roles

- **Customer**: Browse menu, place orders, track deliveries, view invoices
- **Admin**: Full system access including branch management, employee management, payroll, attendance, performance tracking, and analytics
- **Manager**: Orders, HR, reports, and menu management for their branch
- **Employee**: Task management, attendance tracking, salary viewing (includes Chef, Waiter, Delivery, Security subtypes)

## Core Features

- Multi-branch support with centralized administration
- Real-time order tracking with status updates (pending, preparing, ready, delivered)
- QR code ordering for customer self-service
- Employee attendance and payroll management
- Performance evaluation and points system
- Analytics dashboard with sales and revenue tracking
- Role-based navigation and permissions

## Current State

The application uses mock data stored in `lib/data.js` and localStorage for authentication. It's designed to be API-ready for backend integration.
