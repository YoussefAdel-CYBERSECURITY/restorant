'use client';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Card from '@/components/UI/Card';
import Button from '@/components/UI/Button';
import { getCurrentUser, ROLES } from '@/lib/auth';
import { orders, employees, branches } from '@/lib/data';
import styles from '../manager.module.css';

export default function ManagerReportsPage() {
  const router = useRouter();
  const [user, setUser] = useState(null);
  const [branch, setBranch] = useState(null);
  const [dateRange, setDateRange] = useState('today');

  useEffect(() => {
    const currentUser = getCurrentUser();
    if (!currentUser || currentUser.role !== ROLES.MANAGER) {
      router.push('/dashboard');
      return;
    }
    setUser(currentUser);
    
    const userBranch = branches.find(b => b.id === currentUser.branchId);
    setBranch(userBranch);
  }, [router]);

  if (!user || !branch) return null;

  const branchOrders = orders.filter(o => o.branchId === user.branchId);
  const branchEmployees = employees.filter(e => e.branchId === user.branchId);
  const totalRevenue = branchOrders.reduce((sum, o) => sum + o.total, 0);
  const avgOrderValue = totalRevenue / branchOrders.length || 0;

  const handleGenerateReport = () => {
    alert(`Generating report for ${dateRange}...`);
  };

  return (
    <div>
      <div className={styles.header}>
        <div>
          <h1>Branch Reports</h1>
          <p className={styles.subtitle}>Analytics for {branch.name}</p>
        </div>
        <Button onClick={handleGenerateReport}>Generate Report</Button>
      </div>

      <div className={styles.statsGrid}>
        <div className={styles.statCard} style={{ borderLeftColor: '#10b981' }}>
          <div className={styles.statIcon}>💰</div>
          <div className={styles.statContent}>
            <div className={styles.statLabel}>Total Revenue</div>
            <div className={styles.statValue}>${totalRevenue.toFixed(2)}</div>
          </div>
        </div>
        <div className={styles.statCard} style={{ borderLeftColor: '#2563eb' }}>
          <div className={styles.statIcon}>🍽️</div>
          <div className={styles.statContent}>
            <div className={styles.statLabel}>Total Orders</div>
            <div className={styles.statValue}>{branchOrders.length}</div>
          </div>
        </div>
        <div className={styles.statCard} style={{ borderLeftColor: '#f59e0b' }}>
          <div className={styles.statIcon}>📊</div>
          <div className={styles.statContent}>
            <div className={styles.statLabel}>Avg Order Value</div>
            <div className={styles.statValue}>${avgOrderValue.toFixed(2)}</div>
          </div>
        </div>
        <div className={styles.statCard} style={{ borderLeftColor: '#8b5cf6' }}>
          <div className={styles.statIcon}>👥</div>
          <div className={styles.statContent}>
            <div className={styles.statLabel}>Staff Members</div>
            <div className={styles.statValue}>{branchEmployees.length}</div>
          </div>
        </div>
      </div>

      <div style={{ display: 'grid', gap: '1.5rem' }}>
        <Card title="Date Range">
          <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
            {['today', 'week', 'month', 'year'].map(range => (
              <button
                key={range}
                onClick={() => setDateRange(range)}
                style={{
                  padding: '0.75rem 1.5rem',
                  background: dateRange === range ? 'var(--primary)' : 'var(--bg)',
                  color: dateRange === range ? 'white' : 'var(--text)',
                  border: 'none',
                  borderRadius: '0.5rem',
                  cursor: 'pointer',
                  textTransform: 'capitalize',
                }}
              >
                {range}
              </button>
            ))}
          </div>
        </Card>

        <Card title="Order Status Breakdown">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '1rem' }}>
            {['pending', 'preparing', 'ready', 'delivered'].map(status => {
              const count = branchOrders.filter(o => o.status === status).length;
              const percentage = ((count / branchOrders.length) * 100).toFixed(0);
              
              return (
                <div key={status} style={{ textAlign: 'center', padding: '1rem', background: 'var(--bg)', borderRadius: '0.5rem' }}>
                  <div style={{ fontSize: '2rem', fontWeight: 'bold', color: 'var(--primary)' }}>
                    {count}
                  </div>
                  <div style={{ fontSize: '0.875rem', color: 'var(--text-light)', textTransform: 'capitalize', marginTop: '0.25rem' }}>
                    {status}
                  </div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-light)', marginTop: '0.25rem' }}>
                    {percentage}%
                  </div>
                </div>
              );
            })}
          </div>
        </Card>

        <Card title="Staff by Role">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '1rem' }}>
            {['waiter', 'chef', 'delivery', 'security'].map(role => {
              const count = branchEmployees.filter(e => e.role === role).length;
              
              return (
                <div key={role} style={{ textAlign: 'center', padding: '1rem', background: 'var(--bg)', borderRadius: '0.5rem' }}>
                  <div style={{ fontSize: '2rem', fontWeight: 'bold', color: 'var(--primary)' }}>
                    {count}
                  </div>
                  <div style={{ fontSize: '0.875rem', color: 'var(--text-light)', textTransform: 'capitalize', marginTop: '0.25rem' }}>
                    {role}
                  </div>
                </div>
              );
            })}
          </div>
        </Card>
      </div>
    </div>
  );
}
