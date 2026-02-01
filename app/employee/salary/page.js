'use client';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Card from '@/components/UI/Card';
import Table from '@/components/UI/Table';
import { getCurrentUser, ROLES } from '@/lib/auth';
import styles from '../employee.module.css';

export default function EmployeeSalaryPage() {
  const router = useRouter();
  const [user, setUser] = useState(null);
  const [salary, setSalary] = useState({
    base: 3000,
    bonus: 200,
    deduction: 0,
    total: 3200,
  });
  const [performance, setPerformance] = useState({
    points: 0,
    ordersCompleted: 0,
    rating: 0,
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

    // Mock performance data
    setPerformance({
      points: Math.floor(Math.random() * 100) + 50,
      ordersCompleted: Math.floor(Math.random() * 50) + 10,
      rating: (Math.random() * 2 + 3).toFixed(1),
      attendance: Math.floor(Math.random() * 20) + 80,
    });
  }, [router]);

  if (!user) return null;

  const payrollHistory = [
    { month: 'December 2025', base: 3000, bonus: 200, deduction: 0, total: 3200, status: 'Pending' },
    { month: 'November 2025', base: 3000, bonus: 150, deduction: 0, total: 3150, status: 'Paid' },
    { month: 'October 2025', base: 3000, bonus: 100, deduction: 50, total: 3050, status: 'Paid' },
  ];

  const columns = [
    { header: 'Month', accessor: 'month' },
    { header: 'Base Salary', render: (row) => `$${row.base}` },
    { header: 'Bonus', render: (row) => `$${row.bonus}` },
    { header: 'Deduction', render: (row) => `$${row.deduction}` },
    { header: 'Total', render: (row) => `$${row.total}` },
    { header: 'Status', accessor: 'status' },
  ];

  return (
    <div>
      <div className={styles.header}>
        <h1>Salary & Performance</h1>
        <p className={styles.subtitle}>View your salary and performance metrics</p>
      </div>

      <div className={styles.statsGrid}>
        <div className={styles.statCard} style={{ borderLeftColor: '#10b981' }}>
          <div className={styles.statIcon}>💰</div>
          <div className={styles.statContent}>
            <div className={styles.statLabel}>Current Salary</div>
            <div className={styles.statValue}>${salary.total}</div>
          </div>
        </div>
        <div className={styles.statCard} style={{ borderLeftColor: '#8b5cf6' }}>
          <div className={styles.statIcon}>⭐</div>
          <div className={styles.statContent}>
            <div className={styles.statLabel}>Performance Points</div>
            <div className={styles.statValue}>{performance.points}</div>
          </div>
        </div>
        <div className={styles.statCard} style={{ borderLeftColor: '#f59e0b' }}>
          <div className={styles.statIcon}>📊</div>
          <div className={styles.statContent}>
            <div className={styles.statLabel}>Rating</div>
            <div className={styles.statValue}>⭐ {performance.rating}</div>
          </div>
        </div>
      </div>

      <div className={styles.grid}>
        <Card title="Current Month Breakdown">
          <div style={{ padding: '1rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', padding: '0.75rem 0', borderBottom: '1px solid var(--border)' }}>
              <span>Base Salary</span>
              <span style={{ fontWeight: 600 }}>${salary.base}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', padding: '0.75rem 0', borderBottom: '1px solid var(--border)' }}>
              <span style={{ color: 'var(--success)' }}>Bonus</span>
              <span style={{ fontWeight: 600, color: 'var(--success)' }}>+${salary.bonus}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', padding: '0.75rem 0', borderBottom: '1px solid var(--border)' }}>
              <span style={{ color: 'var(--danger)' }}>Deduction</span>
              <span style={{ fontWeight: 600, color: 'var(--danger)' }}>-${salary.deduction}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', padding: '1rem 0', fontSize: '1.25rem' }}>
              <span style={{ fontWeight: 600 }}>Total</span>
              <span style={{ fontWeight: 700, color: 'var(--primary)' }}>${salary.total}</span>
            </div>
          </div>
        </Card>

        <Card title="Performance Metrics">
          <div className={styles.performanceCard}>
            <div className={styles.pointsBadge}>{performance.points}</div>
            <div className={styles.pointsLabel}>Performance Points</div>
            
            <div className={styles.performanceStats}>
              <div className={styles.performanceStat}>
                <div className={styles.performanceStatValue}>
                  {performance.ordersCompleted}
                </div>
                <div className={styles.performanceStatLabel}>
                  {user.role === ROLES.CHEF ? 'Orders Cooked' : 
                   user.role === ROLES.WAITER ? 'Orders Served' :
                   user.role === ROLES.DELIVERY ? 'Deliveries' : 'Tasks'}
                </div>
              </div>
              <div className={styles.performanceStat}>
                <div className={styles.performanceStatValue}>
                  {performance.attendance}%
                </div>
                <div className={styles.performanceStatLabel}>Attendance</div>
              </div>
            </div>
          </div>
        </Card>
      </div>

      <Card title="Payroll History">
        <Table columns={columns} data={payrollHistory} />
      </Card>
    </div>
  );
}
