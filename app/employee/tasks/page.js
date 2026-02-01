'use client';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Card from '@/components/UI/Card';
import Table from '@/components/UI/Table';
import Badge from '@/components/UI/Badge';
import { getCurrentUser, ROLES } from '@/lib/auth';
import { orders as initialOrders, attendance } from '@/lib/data';
import styles from '../employee.module.css';

export default function EmployeeTasksPage() {
  const router = useRouter();
  const [user, setUser] = useState(null);
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    const currentUser = getCurrentUser();
    const employeeRoles = [ROLES.CHEF, ROLES.WAITER, ROLES.DELIVERY, ROLES.SECURITY];
    
    if (!currentUser || !employeeRoles.includes(currentUser.role)) {
      router.push('/dashboard');
      return;
    }
    
    setUser(currentUser);

    // Filter orders by branch
    const branchOrders = initialOrders.filter(o => o.branchId === currentUser.branchId);
    setTasks(branchOrders);
  }, [router]);

  if (!user) return null;

  // Security role shows attendance instead
  if (user.role === ROLES.SECURITY) {
    const columns = [
      { header: 'Date', accessor: 'date' },
      { header: 'Check In', accessor: 'checkIn' },
      { header: 'Check Out', accessor: 'checkOut' },
      {
        header: 'Status',
        render: (row) => (
          <Badge variant={row.status === 'present' ? 'success' : 'danger'}>
            {row.status}
          </Badge>
        )
      },
    ];

    return (
      <div>
        <div className={styles.header}>
          <h1>My Attendance Records</h1>
          <p className={styles.subtitle}>Security attendance tracking</p>
        </div>

        <Card>
          <Table columns={columns} data={attendance} />
        </Card>
      </div>
    );
  }

  const handleStatusChange = (orderId, newStatus) => {
    setTasks(tasks.map(t => 
      t.id === orderId ? { ...t, status: newStatus } : t
    ));
  };

  const getTaskTitle = () => {
    switch (user.role) {
      case ROLES.CHEF:
        return 'Kitchen Orders';
      case ROLES.WAITER:
        return 'Table Orders';
      case ROLES.DELIVERY:
        return 'Delivery Orders';
      default:
        return 'Tasks';
    }
  };

  const getStatusOptions = () => {
    switch (user.role) {
      case ROLES.CHEF:
        return ['pending', 'preparing', 'ready'];
      case ROLES.WAITER:
        return ['pending', 'preparing', 'ready', 'delivered'];
      case ROLES.DELIVERY:
        return ['ready', 'delivered'];
      default:
        return ['pending', 'completed'];
    }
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
      header: 'Update Status',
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
          {getStatusOptions().map(status => (
            <option key={status} value={status}>
              {status.charAt(0).toUpperCase() + status.slice(1)}
            </option>
          ))}
        </select>
      ),
    },
  ];

  return (
    <div>
      <div className={styles.header}>
        <h1>{getTaskTitle()}</h1>
        <p className={styles.subtitle}>Manage your assigned tasks</p>
      </div>

      <div className={styles.statsGrid}>
        <div className={styles.statCard} style={{ borderLeftColor: '#f59e0b' }}>
          <div className={styles.statIcon}>📋</div>
          <div className={styles.statContent}>
            <div className={styles.statLabel}>Total Tasks</div>
            <div className={styles.statValue}>{tasks.length}</div>
          </div>
        </div>
        <div className={styles.statCard} style={{ borderLeftColor: '#2563eb' }}>
          <div className={styles.statIcon}>⏳</div>
          <div className={styles.statContent}>
            <div className={styles.statLabel}>Pending</div>
            <div className={styles.statValue}>
              {tasks.filter(t => t.status === 'pending').length}
            </div>
          </div>
        </div>
        <div className={styles.statCard} style={{ borderLeftColor: '#10b981' }}>
          <div className={styles.statIcon}>✓</div>
          <div className={styles.statContent}>
            <div className={styles.statLabel}>Completed</div>
            <div className={styles.statValue}>
              {tasks.filter(t => t.status === 'delivered' || t.status === 'ready').length}
            </div>
          </div>
        </div>
      </div>

      <Card>
        <Table columns={columns} data={tasks} />
      </Card>
    </div>
  );
}
