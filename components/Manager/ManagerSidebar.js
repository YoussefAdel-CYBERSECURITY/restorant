'use client';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { logout } from '@/lib/auth';
import { branches } from '@/lib/data';
import styles from './ManagerSidebar.module.css';

export default function ManagerSidebar({ user }) {
  const pathname = usePathname();
  const router = useRouter();
  const branch = branches.find(b => b.id === user?.branchId);

  const navItems = [
    { href: '/manager', label: 'Dashboard', icon: '📊' },
    { href: '/manager/employees', label: 'Staff', icon: '👥' },
    { href: '/manager/attendance', label: 'Attendance', icon: '📅' },
    { href: '/manager/orders', label: 'Orders', icon: '🍽️' },
    { href: '/manager/menu', label: 'Menu', icon: '📋' },
    { href: '/manager/reports', label: 'Reports', icon: '📈' },
  ];

  const handleLogout = () => {
    logout();
    router.push('/auth/login');
  };

  return (
    <aside className={styles.sidebar}>
      <div className={styles.logo}>
        <span className={styles.logoIcon}>🏢</span>
        <span className={styles.logoText}>Manager Panel</span>
      </div>
      
      <div className={styles.branchBadge}>
        <div className={styles.branchName}>{branch?.name}</div>
        <div className={styles.branchRole}>Branch Manager</div>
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
          <div className={styles.userRole}>Manager</div>
        </div>
        <button onClick={handleLogout} className={styles.logoutBtn}>
          <span>🚪</span>
          <span>Logout</span>
        </button>
      </div>
    </aside>
  );
}
