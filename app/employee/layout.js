'use client';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import EmployeeSidebar from '@/components/Employee/EmployeeSidebar';
import { getCurrentUser, ROLES } from '@/lib/auth';
import styles from './layout.module.css';

export default function EmployeeLayout({ children }) {
  const [user, setUser] = useState(null);
  const router = useRouter();

  useEffect(() => {
    const currentUser = getCurrentUser();
    const employeeRoles = [ROLES.CHEF, ROLES.WAITER, ROLES.DELIVERY, ROLES.SECURITY];
    
    if (!currentUser || !employeeRoles.includes(currentUser.role)) {
      router.push('/dashboard');
    } else {
      setUser(currentUser);
    }
  }, [router]);

  if (!user) return null;

  return (
    <div className={styles.layout}>
      <EmployeeSidebar user={user} />
      <main className={styles.main}>
        {children}
      </main>
    </div>
  );
}
