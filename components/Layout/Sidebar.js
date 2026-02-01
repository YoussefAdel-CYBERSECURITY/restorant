'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import styles from './Sidebar.module.css';
import { hasPermission } from '@/lib/auth';

export default function Sidebar({ user }) {
  const pathname = usePathname();

  const navItems = [
    { href: '/dashboard', label: 'Dashboard', icon: '📊', permission: 'dashboard' },
    { href: '/orders', label: 'Orders', icon: '🍽️', permission: 'orders' },
    { href: '/menu', label: 'Menu', icon: '📋', permission: 'menu' },
    { href: '/qr-order', label: 'QR Order', icon: '📱', permission: 'qr-order' },
    { href: '/hr', label: 'HR System', icon: '👥', permission: 'hr' },
    { href: '/reports', label: 'Reports', icon: '📈', permission: 'reports' },
  ];

  return (
    <aside className={styles.sidebar}>
      <div className={styles.logo}>
        <span className={styles.logoIcon}>🍴</span>
        <span className={styles.logoText}>RestaurantOS</span>
      </div>
      
      <nav className={styles.nav}>
        {navItems.map(item => (
          hasPermission(user?.role, item.permission) && (
            <Link 
              key={item.href}
              href={item.href}
              className={`${styles.navItem} ${pathname === item.href ? styles.active : ''}`}
            >
              <span className={styles.icon}>{item.icon}</span>
              <span>{item.label}</span>
            </Link>
          )
        ))}
      </nav>

      <div className={styles.user}>
        <div className={styles.userInfo}>
          <div className={styles.userName}>{user?.name}</div>
          <div className={styles.userRole}>{user?.role}</div>
        </div>
      </div>
    </aside>
  );
}
