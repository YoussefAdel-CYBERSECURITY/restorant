'use client';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { logout } from '@/lib/auth';
import styles from './AdminSidebar.module.css';

export default function AdminSidebar({ user }) {
  const pathname = usePathname();
  const router = useRouter();

  const navItems = [
    { href: '/admin', label: 'Dashboard', icon: '📊' },
    { href: '/admin/branches', label: 'Branches', icon: '🏢' },
    { href: '/admin/employees', label: 'Employees', icon: '👥' },
    { href: '/admin/attendance', label: 'Attendance', icon: '📅' },
    { href: '/admin/payroll', label: 'Payroll', icon: '💵' },
    { href: '/admin/performance', label: 'Performance', icon: '⭐' },
    { href: '/admin/orders', label: 'All Orders', icon: '📋' },
    { href: '/admin/reports', label: 'Reports', icon: '📈' },
    { href: '/admin/settings', label: 'Settings', icon: '⚙️' },
  ];

  const handleLogout = () => {
    logout();
    router.push('/auth/login');
  };

  return (
    <aside className={styles.sidebar}>
      <div className={styles.logo}>
        <span className={styles.logoIcon}>👑</span>
        <span className={styles.logoText}>Admin Panel</span>
      </div>
      
      <nav className={styles.nav}>
        {navItems.map(item => (
          <Link 
            key={item.href}
            href={item.href}
            className={`${styles.navItem} ${pathname === item.href ? styles.active : ''}`}
          >
            <span className={styles.icon}>{item.icon}</span>
            <span>{item.label}</span>
          </Link>
        ))}
      </nav>

      <div className={styles.user}>
        <div className={styles.userInfo}>
          <div className={styles.userName}>{user?.name}</div>
          <div className={styles.userRole}>Administrator</div>
        </div>
        <button onClick={handleLogout} className={styles.logoutBtn}>
          <span>🚪</span>
          <span>Logout</span>
        </button>
      </div>
    </aside>
  );
}
