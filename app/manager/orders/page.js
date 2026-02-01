'use client';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Card from '@/components/UI/Card';
import Table from '@/components/UI/Table';
import Badge from '@/components/UI/Badge';
import { getCurrentUser, ROLES } from '@/lib/auth';
import { orders as initialOrders } from '@/lib/data';
import styles from '../manager.module.css';

export default function ManagerOrdersPage() {
  const router = useRouter();
  const [user, setUser] = useState(null);
  const [orders, setOrders] = useState([]);
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    const currentUser = getCurrentUser();
    if (!currentUser || currentUser.role !== ROLES.MANAGER) {
      router.push('/dashboard');
      return;
    }
    setUser(currentUser);

    // Filter orders by branch
    const branchOrders = initialOrders.filter(o => o.branchId === currentUser.branchId);
    setOrders(branchOrders);
  }, [router]);

  const filteredOrders = filter === 'all' 
    ? orders 
    : orders.filter(o => o.status === filter);

  const handleStatusChange = (orderId, newStatus) => {
    setOrders(orders.map(o => 
      o.id === orderId ? { ...o, status: newStatus } : o
    ));
  };

  const columns = [
    { header: 'Order ID', render: (row) => `#${row.id}` },
    { header: 'Table', accessor: 'table' },
    { header: 'Items', render: (row) => `${row.items.length} items` },
    {
      header: 'Status',
      render: (row) => {
        const variants = {
          pending: 'warning',
          preparing: 'info',
          ready: 'success',
          delivered: 'default'
        };
        return <Badge variant={variants[row.status]}>{row.status}</Badge>;
      }
    },
    { header: 'Total', render: (row) => `$${row.total.toFixed(2)}` },
    {
      header: 'Change Status',
      render: (row) => (
        <select
          value={row.status}
          onChange={(e) => handleStatusChange(row.id, e.target.value)}
          style={{ 
            padding: '0.5rem', 
            border: '1px solid var(--border)', 
            borderRadius: '0.5rem',
            cursor: 'pointer'
          }}
        >
          <option value="pending">Pending</option>
          <option value="preparing">Preparing</option>
          <option value="ready">Ready</option>
          <option value="delivered">Delivered</option>
        </select>
      ),
    },
  ];

  if (!user) return null;

  return (
    <div>
      <div className={styles.header}>
        <div>
          <h1>Branch Orders</h1>
          <p className={styles.subtitle}>Manage orders for your branch</p>
        </div>
      </div>

      <div className={styles.statsGrid}>
        <div className={styles.statCard} style={{ borderLeftColor: '#f59e0b' }}>
          <div className={styles.statIcon}>⏳</div>
          <div className={styles.statContent}>
            <div className={styles.statLabel}>Pending</div>
            <div className={styles.statValue}>
              {orders.filter(o => o.status === 'pending').length}
            </div>
          </div>
        </div>
        <div className={styles.statCard} style={{ borderLeftColor: '#2563eb' }}>
          <div className={styles.statIcon}>🔥</div>
          <div className={styles.statContent}>
            <div className={styles.statLabel}>Preparing</div>
            <div className={styles.statValue}>
              {orders.filter(o => o.status === 'preparing').length}
            </div>
          </div>
        </div>
        <div className={styles.statCard} style={{ borderLeftColor: '#10b981' }}>
          <div className={styles.statIcon}>✓</div>
          <div className={styles.statContent}>
            <div className={styles.statLabel}>Ready</div>
            <div className={styles.statValue}>
              {orders.filter(o => o.status === 'ready').length}
            </div>
          </div>
        </div>
      </div>

      <Card>
        <div style={{ marginBottom: '1rem', display: 'flex', gap: '0.5rem' }}>
          {['all', 'pending', 'preparing', 'ready', 'delivered'].map(status => (
            <button
              key={status}
              onClick={() => setFilter(status)}
              style={{
                padding: '0.5rem 1rem',
                borderRadius: '0.5rem',
                background: filter === status ? 'var(--primary)' : 'var(--bg)',
                color: filter === status ? 'white' : 'var(--text)',
                border: 'none',
                cursor: 'pointer',
                textTransform: 'capitalize',
              }}
            >
              {status}
            </button>
          ))}
        </div>
        <Table columns={columns} data={filteredOrders} />
      </Card>
    </div>
  );
}
