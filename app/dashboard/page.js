'use client';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Card from '@/components/UI/Card';
import { getCurrentUser, ROLES } from '@/lib/auth';
import { orders, employees } from '@/lib/data';
import styles from './page.module.css';

export default function Dashboard() {
  const router = useRouter();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({
    totalOrders: 0,
    pendingOrders: 0,
    revenue: 0,
    employees: 0,
  });

  useEffect(() => {
    const currentUser = getCurrentUser();
    
    // Redirect based on role immediately
    if (currentUser?.role === ROLES.ADMIN) {
      router.replace('/admin');
      return;
    }
    
    if (currentUser?.role === ROLES.MANAGER) {
      router.replace('/manager');
      return;
    }
    
    const employeeRoles = [ROLES.CHEF, ROLES.WAITER, ROLES.DELIVERY, ROLES.SECURITY];
    if (currentUser && employeeRoles.includes(currentUser.role)) {
      router.replace('/employee');
      return;
    }
    
    if (currentUser?.role === ROLES.CUSTOMER) {
      router.replace('/customer');
      return;
    }

    // If no user, redirect to login
    if (!currentUser) {
      router.replace('/auth/login');
      return;
    }
    
    setUser(currentUser);
    setLoading(false);
    
    const pending = orders.filter(o => o.status === 'pending').length;
    const revenue = orders.reduce((sum, o) => sum + o.total, 0);
    
    setStats({
      totalOrders: orders.length,
      pendingOrders: pending,
      revenue: revenue,
      employees: employees.length,
    });
  }, [router]);

  // Show nothing while redirecting (no white flash)
  if (loading || !user) {
    return null;
  }

  const statCards = [
    { label: 'Total Orders', value: stats.totalOrders, icon: '🍽️', color: '#2563eb' },
    { label: 'Pending Orders', value: stats.pendingOrders, icon: '⏳', color: '#f59e0b' },
    { label: 'Revenue Today', value: `$${stats.revenue.toFixed(2)}`, icon: '💰', color: '#10b981' },
    { label: 'Employees', value: stats.employees, icon: '👥', color: '#8b5cf6' },
  ];

  return (
    <div>
      <div className={styles.header}>
        <h1>Dashboard</h1>
        <p className={styles.welcome}>Welcome back, {user?.name}!</p>
      </div>

      <div className={styles.statsGrid}>
        {statCards.map((stat, idx) => (
          <div key={idx} className={styles.statCard} style={{ borderLeftColor: stat.color }}>
            <div className={styles.statIcon}>{stat.icon}</div>
            <div className={styles.statContent}>
              <div className={styles.statLabel}>{stat.label}</div>
              <div className={styles.statValue}>{stat.value}</div>
            </div>
          </div>
        ))}
      </div>

      <div className={styles.grid}>
        <Card title="Recent Orders">
          <div className={styles.orderList}>
            {orders.slice(0, 5).map(order => (
              <div key={order.id} className={styles.orderItem}>
                <div>
                  <div className={styles.orderId}>Order #{order.id}</div>
                  <div className={styles.orderTable}>Table {order.table}</div>
                </div>
                <div className={styles.orderStatus}>
                  <span className={`${styles.badge} ${styles[order.status]}`}>
                    {order.status}
                  </span>
                  <span className={styles.orderTotal}>${order.total}</span>
                </div>
              </div>
            ))}
          </div>
        </Card>

        <Card title="Quick Actions">
          <div className={styles.actions}>
            <button className={styles.actionBtn} onClick={() => router.push('/orders')}>
              <span className={styles.actionIcon}>➕</span>
              <span>New Order</span>
            </button>
            <button className={styles.actionBtn} onClick={() => router.push('/menu')}>
              <span className={styles.actionIcon}>📋</span>
              <span>View Menu</span>
            </button>
            <button className={styles.actionBtn} onClick={() => router.push('/reports')}>
              <span className={styles.actionIcon}>📊</span>
              <span>Reports</span>
            </button>
            <button className={styles.actionBtn} onClick={() => router.push('/qr-order')}>
              <span className={styles.actionIcon}>⚙️</span>
              <span>QR Order</span>
            </button>
          </div>
        </Card>
      </div>
    </div>
  );
}
