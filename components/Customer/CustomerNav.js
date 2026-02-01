'use client';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { logout } from '@/lib/auth';
import styles from './CustomerNav.module.css';

export default function CustomerNav({ user }) {
  const pathname = usePathname();
  const router = useRouter();

  const navItems = [
    { href: '/customer', label: 'Home' },
    { href: '/customer/menu', label: 'Menu' },
    { href: '/customer/cart', label: 'Cart' },
    { href: '/customer/orders', label: 'My Orders' },
    { href: '/customer/profile', label: 'Profile' },
  ];

  const handleLogout = () => {
    logout();
    router.push('/auth/login');
  };

  return (
    <nav className={styles.nav}>
      <div className={styles.container}>
        <div className={styles.logo}>
          <span className={styles.logoText}>RestaurantOS</span>
        </div>

        <div className={styles.navItems}>
          {navItems.map(item => (
            <Link
              key={item.href}
              href={item.href}
              className={`${styles.navItem} ${pathname === item.href ? styles.active : ''}`}
            >
              {item.label}
            </Link>
          ))}
        </div>

        <div className={styles.userSection}>
          <span className={styles.userName}>{user?.name}</span>
          <button onClick={handleLogout} className={styles.logoutBtn}>
            Logout
          </button>
        </div>
      </div>
    </nav>
  );
}
