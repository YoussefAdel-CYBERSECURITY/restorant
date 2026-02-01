'use client';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Card from '@/components/UI/Card';
import { getCurrentUser, ROLES } from '@/lib/auth';
import { orders, branches } from '@/lib/data';
import styles from './employee.module.css';

export default function EmployeeDashboard() {
  const router = useRouter();
  const [user, setUser] = useState(null);
  const [branch, setBranch] = useState(null);
  const [stats, setStats] = useState({
    tasksToday: 0,
    completed: 0,
    points: 0,
    attendance: 0,
  });

  useEffect(() => {
    const currentUser = getCurrentUser();
    const employeeRoles = [ROLES.CHEF, ROLES.WAITER, ROLES.DELIVERY, ROLES.SECURITY];
    
    if (!currentUser || !employeeRoles.includes(currentUser.role)) {
      router.push('/dashboard');
      return;
    }
    
    setUser(currentUser);
    
    const userBranch = branches.find(b => b.id === currentUser.branchId);
    setBranch(userBranch);

    // Mock stats
    setStats({
      tasksToday: Math.floor(Math.random() * 20) + 5,
      completed: Math.floor(Math.random() * 15) + 3,
      points: Math.floor(Math.random() * 100) + 50,
      attendance: 95,
    });
  }, [router]);

  if (!user || !branch) return null;

  const getRoleSpecificStats = () => {
    switch (user.role) {
      case ROLES.CHEF:
        return [
          { label: 'Orders Today', value: stats.tasksToday, icon: '🍳', color: '#f59e0b' },
          { label: 'Completed', value: stats.completed, icon: '✓', color: '#10b981' },
          { label: 'Performance Points', value: stats.points, icon: '⭐', color: '#8b5cf6' },
        ];
      case ROLES.WAITER:
        return [
          { label: 'Tables Served', value: stats.tasksToday, icon: '🍽️', color: '#2563eb' },
          { label: 'Orders Taken', value: stats.completed, icon: '📋', color: '#10b981' },
          { label: 'Performance Points', value: stats.points, icon: '⭐', color: '#8b5cf6' },
        ];
      case ROLES.DELIVERY:
        return [
          { label: 'Deliveries Today', value: stats.tasksToday, icon: '🚚', color: '#06b6d4' },
          { label: 'Completed', value: stats.completed, icon: '✓', color: '#10b981' },
          { label: 'Performance Points', value: stats.points, icon: '⭐', color: '#8b5cf6' },
        ];
      case ROLES.SECURITY:
        return [
          { label: 'Shift Hours', value: '8h', icon: '⏰', color: '#64748b' },
          { label: 'Attendance', value: `${stats.attendance}%`, icon: '📅', color: '#10b981' },
          { label: 'Performance Points', value: stats.points, icon: '⭐', color: '#8b5cf6' },
        ];
      default:
        return [];
    }
  };

  const statCards = getRoleSpecificStats();

  const recentTasks = orders.slice(0, 5).map(order => ({
    id: order.id,
    title: `Order #${order.id}`,
    detail: `Table ${order.table}`,
    status: order.status,
  }));

  return (
    <div>
      <div className={styles.header}>
        <h1>Welcome, {user.name}!</h1>
        <p className={styles.subtitle}>
          {user.role.charAt(0).toUpperCase() + user.role.slice(1)} at {branch.name}
        </p>
      </div>

      <div className={styles.statsGrid}>
        {statCards.map((stat, idx) => (
          <div 
            key={idx} 
            className={styles.statCard} 
            style={{ borderLeftColor: stat.color }}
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
        {user.role !== ROLES.SECURITY && (
          <Card title="Recent Tasks">
            <div className={styles.taskList}>
              {recentTasks.map(task => (
                <div key={task.id} className={styles.taskItem}>
                  <div className={styles.taskInfo}>
                    <div className={styles.taskTitle}>{task.title}</div>
                    <div className={styles.taskDetail}>{task.detail}</div>
                  </div>
                  <span className={`${styles.badge} ${styles[task.status]}`}>
                    {task.status}
                  </span>
                </div>
              ))}
            </div>
          </Card>
        )}

        <Card title="Quick Actions">
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            <button
              onClick={() => router.push('/employee/tasks')}
              style={{
                padding: '1rem',
                background: 'var(--primary)',
                color: 'white',
                border: 'none',
                borderRadius: '0.5rem',
                cursor: 'pointer',
                fontWeight: 600,
              }}
            >
              {user.role === ROLES.SECURITY ? 'View Attendance' : 'View All Tasks'}
            </button>
            <button
              onClick={() => router.push('/employee/attendance')}
              style={{
                padding: '1rem',
                background: 'var(--success)',
                color: 'white',
                border: 'none',
                borderRadius: '0.5rem',
                cursor: 'pointer',
                fontWeight: 600,
              }}
            >
              Check In/Out
            </button>
            <button
              onClick={() => router.push('/employee/salary')}
              style={{
                padding: '1rem',
                background: 'var(--secondary)',
                color: 'white',
                border: 'none',
                borderRadius: '0.5rem',
                cursor: 'pointer',
                fontWeight: 600,
              }}
            >
              View Salary & Performance
            </button>
          </div>
        </Card>
      </div>
    </div>
  );
}
