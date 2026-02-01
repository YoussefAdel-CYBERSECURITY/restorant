'use client';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Card from '@/components/UI/Card';
import { getCurrentUser, ROLES } from '@/lib/auth';
import { branches, employees, orders, attendance } from '@/lib/data';
import styles from './manager.module.css';

export default function ManagerDashboard() {
  const router = useRouter();
  const [user, setUser] = useState(null);
  const [branch, setBranch] = useState(null);
  const [stats, setStats] = useState({
    totalOrders: 0,
    pendingOrders: 0,
    revenue: 0,
    employees: 0,
    presentToday: 0,
  });

  useEffect(() => {
    const currentUser = getCurrentUser();
    if (!currentUser || currentUser.role !== ROLES.MANAGER) {
      router.push('/dashboard');
      return;
    }
    setUser(currentUser);

    const userBranch = branches.find(b => b.id === currentUser.branchId);
    setBranch(userBranch);

    // Filter data by branch
    const branchOrders = orders.filter(o => o.branchId === currentUser.branchId);
    const branchEmployees = employees.filter(e => e.branchId === currentUser.branchId);
    const branchAttendance = attendance.filter(a => {
      const emp = employees.find(e => e.id === a.employeeId);
      return emp?.branchId === currentUser.branchId;
    });

    const pending = branchOrders.filter(o => o.status === 'pending').length;
    const revenue = branchOrders.reduce((sum, o) => sum + o.total, 0);
    const present = branchAttendance.filter(a => a.status === 'present').length;

    setStats({
      totalOrders: branchOrders.length,
      pendingOrders: pending,
      revenue: revenue,
      employees: branchEmployees.length,
      presentToday: present,
    });
  }, [router]);

  if (!user || !branch) return null;

  const statCards = [
    { label: 'Total Orders', value: stats.totalOrders, icon: '🍽️', color: '#2563eb', link: '/manager/orders' },
    { label: 'Pending Orders', value: stats.pendingOrders, icon: '⏳', color: '#f59e0b', link: '/manager/orders' },
    { label: 'Revenue Today', value: `$${stats.revenue.toFixed(2)}`, icon: '💰', color: '#10b981', link: '/manager/reports' },
    { label: 'Staff Members', value: stats.employees, icon: '👥', color: '#8b5cf6', link: '/manager/employees' },
    { label: 'Present Today', value: stats.presentToday, icon: '✓', color: '#06b6d4', link: '/manager/attendance' },
  ];

  const quickActions = [
    { label: 'Manage Staff', icon: '👥', link: '/manager/employees' },
    { label: 'View Orders', icon: '📋', link: '/manager/orders' },
    { label: 'Attendance', icon: '📅', link: '/manager/attendance' },
    { label: 'Menu Items', icon: '🍕', link: '/manager/menu' },
    { label: 'Reports', icon: '📊', link: '/manager/reports' },
  ];

  const recentOrders = orders
    .filter(o => o.branchId === user.branchId)
    .slice(0, 5);

  return (
    <div>
      <div className={styles.header}>
        <div>
          <h1>{branch.name}</h1>
          <p className={styles.subtitle}>Branch Manager Dashboard</p>
        </div>
        <div className={styles.branchInfo}>
          <div className={styles.branchDetail}>
            <span className={styles.branchLabel}>📍 Address:</span>
            <span>{branch.address}</span>
          </div>
          <div className={styles.branchDetail}>
            <span className={styles.branchLabel}>📞 Phone:</span>
            <span>{branch.phone}</span>
          </div>
        </div>
      </div>

      <div className={styles.statsGrid}>
        {statCards.map((stat, idx) => (
          <div 
            key={idx} 
            className={styles.statCard} 
            style={{ borderLeftColor: stat.color }}
            onClick={() => router.push(stat.link)}
          >
            <div className={styles.statIcon}>{stat.icon}</div>
            <div className={styles.statContent}>
              <div className={styles.statLabel}>{stat.label}</div>
              <div className={styles.statValue}>{stat.value}</div>
            </div>
          </div>
        ))}
      </div>

      <div className={styles.grid}>
        <Card title="Quick Actions">
          <div className={styles.actionsGrid}>
            {quickActions.map((action, idx) => (
              <button
                key={idx}
                className={styles.actionCard}
                onClick={() => router.push(action.link)}
              >
                <span className={styles.actionIcon}>{action.icon}</span>
                <span className={styles.actionLabel}>{action.label}</span>
              </button>
            ))}
          </div>
        </Card>

        <Card title="Recent Orders">
          <div className={styles.orderList}>
            {recentOrders.length > 0 ? (
              recentOrders.map(order => (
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
              ))
            ) : (
              <p className={styles.emptyState}>No orders yet</p>
            )}
          </div>
        </Card>
      </div>
    </div>
  );
}
