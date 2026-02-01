'use client';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import ManagerSidebar from '@/components/Manager/ManagerSidebar';
import { getCurrentUser, ROLES } from '@/lib/auth';
import styles from './layout.module.css';

export default function ManagerLayout({ children }) {
  const [user, setUser] = useState(null);
  const router = useRouter();

  useEffect(() => {
    const currentUser = getCurrentUser();
    if (!currentUser || currentUser.role !== ROLES.MANAGER) {
      router.push('/dashboard');
    } else {
      setUser(currentUser);
    }
  }, [router]);

  if (!user) return null;

  return (
    <div className={styles.layout}>
      <ManagerSidebar user={user} />
      <main className={styles.main}>
        {children}
      </main>
    </div>
  );
}
