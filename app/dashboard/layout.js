'use client';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Sidebar from '@/components/Layout/Sidebar';
import { getCurrentUser } from '@/lib/auth';
import styles from './layout.module.css';

export default function DashboardLayout({ children }) {
  const [user, setUser] = useState(null);
  const router = useRouter();

  useEffect(() => {
    const currentUser = getCurrentUser();
    if (!currentUser) {
      router.push('/');
    } else {
      setUser(currentUser);
    }
  }, [router]);

  if (!user) return null;

  return (
    <div className={styles.layout}>
      <Sidebar user={user} />
      <main className={styles.main}>
        {children}
      </main>
    </div>
  );
}
