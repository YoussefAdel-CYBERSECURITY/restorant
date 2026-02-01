'use client';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { logout, ROLES } from '@/lib/auth';
import { branches } from '@/lib/data';
import styles from './EmployeeSidebar.module.css';

export default function EmployeeSidebar({ user }) {
  const pathname = usePathname();
  const router = useRouter();
  const branch = branches.find(b => b.id === user?.branchId);

  const getRoleIcon = (role) => {
    const icons = {
      [ROLES.CHEF]: '👨‍🍳',
      [ROLES.WAITER]: '🍽️',
      [ROLES.DELIVERY]: '🚚',
      [ROLES.SECURITY]: '🛡️',
    };
    return icons[role] || '👤';
  };

  const navItems = [
    { href: '/employee', label: 'Dashboard', icon: '📊' },
    { href: '/employee/tasks', label: user?.role === ROLES.SECURITY ? 'Attendance' : 'Tasks', icon: '📋' },
    { href: '/employee/attendance', label: 'My Attendance', icon: '📅' },
    { href: '/employee/salary', label: 'Salary & Performance', icon: '💰' },
  ];

  const handleLogout = () => {
    logout();
    router.push('/auth/login');
  };

  return (
    <aside className={styles.sidebar}>
      <div className={styles.logo}>
        <span className={styles.logoIcon}>{getRoleIcon(user?.role)}</span>
        <span className={styles.logoText}>Employee Portal</span>
      </div>
      
      <div className={styles.roleBadge}>
        <div className={styles.roleName}>{user?.role}</div>
        <div className={styles.branchName}>{branch?.name}</div>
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
          <div className={styles.userRole}>{user?.role}</div>
        </div>
        <button onClick={handleLogout} className={styles.logoutBtn}>
          <span>🚪</span>
          <span>Logout</span>
        </button>
      </div>
    </aside>
  );
}
