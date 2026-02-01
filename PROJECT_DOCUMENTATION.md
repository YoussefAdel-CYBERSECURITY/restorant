# 🍽️ Restaurant Management System - Full Documentation

## 📋 Project Overview

**Restaurant Management System** هو نظام إدارة مطاعم متكامل مبني بـ **Next.js 16.1.0** مع **Turbopack**. النظام بيدعم 4 أنواع مستخدمين مختلفة مع صلاحيات وواجهات مخصصة لكل نوع.

---

## 🏗️ Project Structure (الهيكل التنظيمي)

```
restaurant-management/
│
├── app/                          # Next.js App Directory (App Router)
│   ├── layout.js                 # Root Layout (الـ Layout الأساسي)
│   ├── page.js                   # Home Page (الصفحة الرئيسية)
│   ├── globals.css               # Global Styles
│   │
│   ├── auth/                     # Authentication Pages (صفحات تسجيل الدخول)
│   │   ├── login/
│   │   │   ├── page.js           # Login Page
│   │   │   └── login.module.css
│   │   ├── register/
│   │   │   ├── page.js           # Sign Up Page
│   │   │   └── register.module.css
│   │   └── forgot-password/
│   │       ├── page.js           # Forgot Password Page
│   │       └── forgot.module.css
│   │
│   ├── dashboard/                # Dashboard (صفحة التوجيه)
│   │   ├── page.js               # Redirects users based on role
│   │   └── page.module.css
│   │
│   ├── customer/                 # Customer Portal (بوابة العملاء)
│   │   ├── page.js               # Customer Home
│   │   ├── customer.module.css
│   │   ├── menu/                 # Menu Page
│   │   ├── cart/                 # Shopping Cart
│   │   ├── orders/               # My Orders
│   │   ├── profile/              # Profile Page
│   │   ├── track/[id]/           # Track Order (Dynamic Route)
│   │   ├── invoice/[id]/         # Invoice Page
│   │   └── story/                # Our Story Page
│   │
│   ├── admin/                    # Admin Panel (لوحة تحكم الأدمن)
│   │   ├── page.js               # Admin Dashboard (Analytics)
│   │   ├── admin.module.css
│   │   ├── layout.js             # Admin Layout with Sidebar
│   │   ├── branches/             # Branches Management
│   │   ├── employees/            # Employees Management
│   │   ├── orders/               # Orders Management
│   │   ├── attendance/           # Attendance Tracking
│   │   ├── payroll/              # Payroll Management
│   │   ├── performance/          # Performance & Points
│   │   ├── reports/              # Reports & Analytics
│   │   └── settings/             # System Settings
│   │
│   ├── manager/                  # Manager Portal (بوابة المدير)
│   │   └── page.js
│   │
│   └── employee/                 # Employee Portal (بوابة الموظفين)
│       ├── page.js               # Employee Dashboard
│       └── employee.module.css
│
├── components/                   # Reusable Components
│   ├── Admin/
│   │   └── AdminSidebar.js       # Admin Navigation Sidebar
│   ├── Customer/
│   │   └── CustomerNav.js        # Customer Navigation Bar
│   ├── Employee/
│   ├── Manager/
│   ├── Layout/
│   └── UI/                       # UI Components
│       ├── Card.js
│       ├── Button.js
│       ├── Table.js
│       ├── Modal.js
│       └── Badge.js
│
├── lib/                          # Utility Functions & Data
│   ├── auth.js                   # Authentication Logic
│   ├── data.js                   # Mock Data (branches, employees, orders, etc.)
│   └── cartStore.js              # Cart State Management (Zustand)
│
├── public/                       # Static Assets
│   └── images/
│
├── package.json                  # Dependencies
├── next.config.js                # Next.js Configuration
└── jsconfig.json                 # JavaScript Configuration

```

---

## 👥 User Roles & Permissions (الأدوار والصلاحيات)

### 1. **Customer (العميل)** 🛍️
**الصلاحيات:**
- تصفح المنيو
- إضافة أصناف للسلة
- تقديم طلبات
- تتبع الطلبات
- عرض الفواتير
- إدارة الملف الشخصي

**الصفحات:**
- `/customer` - Home Page
- `/customer/menu` - Menu
- `/customer/cart` - Shopping Cart
- `/customer/orders` - My Orders
- `/customer/profile` - Profile
- `/customer/track/[id]` - Track Order
- `/customer/invoice/[id]` - Invoice
- `/customer/story` - Our Story

---

### 2. **Admin (الأدمن)** 👨‍💼
**الصلاحيات:**
- الوصول لكل شيء في النظام
- إدارة الفروع
- إدارة الموظفين
- إدارة الطلبات
- تتبع الحضور والغياب
- إدارة الرواتب
- تقييم الأداء
- عرض التقارير والإحصائيات
- إعدادات النظام

**الصفحات:**
- `/admin` - Analytics Dashboard
- `/admin/branches` - Branches Management
- `/admin/employees` - Employees Management
- `/admin/orders` - Orders Management
- `/admin/attendance` - Attendance Tracking
- `/admin/payroll` - Payroll Management
- `/admin/performance` - Performance & Points
- `/admin/reports` - Reports & Analytics
- `/admin/settings` - System Settings

---

### 3. **Manager (المدير)** 👔
**الصلاحيات:**
- إدارة الطلبات
- إدارة الموظفين (محدودة)
- عرض التقارير
- إدارة المنيو

**الصفحات:**
- `/manager` - Manager Dashboard

---

### 4. **Employee (الموظف)** 👨‍🍳👨‍🍽️🚚🔒
**أنواع الموظفين:**
- **Chef (شيف)** 👨‍🍳 - تحضير الطلبات
- **Waiter (ويتر)** 👨‍🍽️ - خدمة الطاولات
- **Delivery (ديليفري)** 🚚 - توصيل الطلبات
- **Security (أمن)** 🔒 - الأمن والحراسة

**الصلاحيات:**
- عرض المهام اليومية
- تسجيل الحضور والانصراف
- عرض الراتب والأداء
- عرض النقاط

**الصفحات:**
- `/employee` - Employee Dashboard

---

## 🔐 Authentication System (نظام المصادقة)

### الملفات المسؤولة:
- `lib/auth.js` - Authentication Logic

### الوظائف الأساسية:

```javascript
// User Roles
ROLES = {
  ADMIN: 'admin',
  MANAGER: 'manager',
  EMPLOYEE: 'employee',
  CHEF: 'chef',
  WAITER: 'waiter',
  DELIVERY: 'delivery',
  SECURITY: 'security',
  CUSTOMER: 'customer',
}

// Functions
login(email, password, role, employeeType)  // تسجيل الدخول
logout()                                     // تسجيل الخروج
getCurrentUser()                             // الحصول على المستخدم الحالي
setCurrentUser(user)                         // حفظ المستخدم
hasPermission(role, permission)              // التحقق من الصلاحيات
```

### آلية العمل:
1. المستخدم يدخل البيانات في صفحة Login
2. يختار الدور (Customer, Admin, Manager, Employee)
3. إذا اختار Employee، يختار نوع الوظيفة (Chef, Waiter, Delivery, Security)
4. النظام يحفظ البيانات في `localStorage`
5. يتم التوجيه مباشرة للصفحة المناسبة:
   - Customer → `/customer`
   - Admin → `/admin`
   - Manager → `/manager`
   - Employee → `/employee`

---

## 🎨 Design System (نظام التصميم)

### Customer Pages (صفحات العملاء)
**الألوان:**
- Background: `#0a0a0a` (أسود داكن)
- Secondary: `#1a1a1a` (رمادي داكن)
- Accent: `#d4a574` (ذهبي)
- Cards: `rgba(255, 255, 255, 0.03)` (شفاف 3%)

**المميزات:**
- Dark theme مع لمسات ذهبية
- Transparent cards مع blur effect
- Restaurant background image
- Real food images من Unsplash

---

### Admin Pages (صفحات الأدمن)
**الألوان:**
- Background: `#f8f9fa` (رمادي فاتح)
- Primary: `#667eea` → `#764ba2` (Gradient بنفسجي)
- Cards: White مع shadows

**المميزات:**
- Modern analytics design
- Charts باستخدام Recharts
- Circular progress indicators
- Card-based layouts
- Gradient buttons
- Hover effects

---

### Auth Pages (صفحات التسجيل)
**الألوان:**
- Background: `#fbbf24` (أصفر)
- Buttons: `#ef4444` (أحمر)
- Accent: `#f59e0b` (برتقالي)

**المميزات:**
- Split screen design
- Slideshow على اليسار
- Form على اليمين
- Real food images
- Smooth transitions

---

## 📊 Data Management (إدارة البيانات)

### Mock Data (`lib/data.js`)
```javascript
// البيانات الوهمية المستخدمة حالياً
branches[]      // الفروع
menuItems[]     // عناصر المنيو
orders[]        // الطلبات
employees[]     // الموظفين
attendance[]    // الحضور والغياب
```

### State Management
- **Cart:** Zustand (`lib/cartStore.js`)
- **User:** localStorage (`lib/auth.js`)

---

## 🛣️ Routing System (نظام التوجيه)

### App Router (Next.js 13+)
النظام بيستخدم **App Router** الجديد من Next.js:

```
/                           → Home Page
/auth/login                 → Login
/auth/register              → Sign Up
/auth/forgot-password       → Forgot Password
/dashboard                  → Redirect Hub
/customer/*                 → Customer Pages
/admin/*                    → Admin Pages
/manager/*                  → Manager Pages
/employee/*                 → Employee Pages
```

### Dynamic Routes
```
/customer/track/[id]        → Track specific order
/customer/invoice/[id]      → View specific invoice
```

---

## 🔄 Authentication Flow (سير عملية المصادقة)

```
1. User visits /auth/login
2. Selects role (Customer/Admin/Manager/Employee)
3. If Employee → Selects job type (Chef/Waiter/Delivery/Security)
4. Enters credentials
5. System calls login() function
6. User data saved to localStorage
7. Direct redirect to appropriate page:
   ├─ Customer  → /customer
   ├─ Admin     → /admin
   ├─ Manager   → /manager
   └─ Employee  → /employee
```

---

## 📦 Dependencies (المكتبات المستخدمة)

```json
{
  "next": "16.1.0",           // React Framework
  "react": "^19",             // UI Library
  "recharts": "^2.x",         // Charts Library
  "zustand": "^4.x"           // State Management (Cart)
}
```

---

## 🎯 Key Features (المميزات الرئيسية)

### ✅ Implemented (تم التنفيذ)
1. ✅ Multi-role authentication system
2. ✅ Customer portal with menu, cart, orders
3. ✅ Admin dashboard with analytics
4. ✅ Employee management
5. ✅ Order tracking
6. ✅ Attendance tracking
7. ✅ Payroll management
8. ✅ Performance evaluation
9. ✅ Reports & analytics
10. ✅ Responsive design
11. ✅ Dark theme for customers
12. ✅ Modern admin interface

### 🔄 Mock Data (بيانات وهمية)
- كل البيانات حالياً mock data
- لازم تتربط بـ Backend API
- localStorage بيستخدم للـ authentication

---

## 🚀 How to Run (كيفية التشغيل)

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

**Development URL:** `http://localhost:3000`

---

## 🔮 Future Enhancements (تحسينات مستقبلية)

### Backend Integration
- [ ] Connect to real database (MongoDB/PostgreSQL)
- [ ] Implement real authentication (JWT/OAuth)
- [ ] Create REST API or GraphQL
- [ ] File upload for images
- [ ] Payment gateway integration

### Features
- [ ] Real-time order updates (WebSocket)
- [ ] Push notifications
- [ ] Email notifications
- [ ] SMS notifications
- [ ] QR code ordering
- [ ] Table reservation system
- [ ] Loyalty program
- [ ] Reviews & ratings
- [ ] Multi-language support
- [ ] Dark/Light mode toggle

### Admin Features
- [ ] Advanced analytics
- [ ] Export reports (PDF/Excel)
- [ ] Inventory management
- [ ] Supplier management
- [ ] Kitchen display system
- [ ] Staff scheduling

---

## 📱 Responsive Design

النظام responsive ويشتغل على:
- 💻 Desktop (1920px+)
- 💻 Laptop (1024px - 1920px)
- 📱 Tablet (768px - 1024px)
- 📱 Mobile (< 768px)

---

## 🎨 Design Patterns Used

1. **Component-Based Architecture** - كل حاجة component منفصل
2. **CSS Modules** - Scoped styling لكل component
3. **Role-Based Access Control (RBAC)** - صلاحيات حسب الدور
4. **Mock Data Pattern** - بيانات وهمية للتطوير
5. **Client-Side Routing** - Next.js App Router
6. **State Management** - Zustand للـ cart

---

## 🔒 Security Considerations

### Current (حالياً)
- ⚠️ Mock authentication (localStorage)
- ⚠️ No password encryption
- ⚠️ No session management
- ⚠️ No CSRF protection

### Needed (مطلوب)
- 🔐 Real authentication system
- 🔐 Password hashing (bcrypt)
- 🔐 JWT tokens
- 🔐 HTTPS
- 🔐 Rate limiting
- 🔐 Input validation
- 🔐 XSS protection

---

## 📝 Code Structure Best Practices

### File Naming
- Components: `PascalCase.js` (e.g., `CustomerNav.js`)
- Pages: `page.js` (Next.js convention)
- Styles: `*.module.css` (CSS Modules)
- Utils: `camelCase.js` (e.g., `auth.js`)

### Folder Organization
```
feature/
├── page.js           # Main page component
├── feature.module.css # Styles
└── components/       # Feature-specific components
```

---

## 🎓 Technologies & Concepts

### Frontend
- **Next.js 16** - React framework with App Router
- **React 19** - UI library
- **CSS Modules** - Scoped styling
- **Recharts** - Data visualization

### State Management
- **Zustand** - Cart state
- **localStorage** - User session

### Routing
- **App Router** - File-based routing
- **Dynamic Routes** - `[id]` parameters
- **Client-Side Navigation** - `useRouter` hook

---

## 📞 Support & Contact

للأسئلة أو المساعدة، يمكنك:
- مراجعة الكود في المشروع
- قراءة Next.js documentation
- البحث عن أمثلة مشابهة

---

## 📄 License

هذا المشروع تعليمي ويمكن استخدامه بحرية.

---

**Last Updated:** January 2, 2026
**Version:** 1.0.0
**Built with:** ❤️ using Next.js & React
