'use client';
import { useState } from 'react';
import Card from '@/components/UI/Card';
import Table from '@/components/UI/Table';
import Button from '@/components/UI/Button';
import Badge from '@/components/UI/Badge';
import { orders, menuItems } from '@/lib/data';
import styles from './page.module.css';

export default function OrdersPage() {
  const [filter, setFilter] = useState('all');

  const filteredOrders = filter === 'all' 
    ? orders 
    : orders.filter(o => o.status === filter);

  const columns = [
    { header: 'Order ID', accessor: 'id', render: (row) => `#${row.id}` },
    { header: 'Table', accessor: 'table' },
    { 
      header: 'Items', 
      render: (row) => row.items.length + ' items'
    },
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
    { 
      header: 'Total', 
      render: (row) => `$${row.total.toFixed(2)}`
    },
  ];

  return (
    <div>
      <div className={styles.header}>
        <h1>Orders Management</h1>
        <Button>+ New Order</Button>
      </div>

      <Card>
        <div className={styles.filters}>
          {['all', 'pending', 'preparing', 'ready', 'delivered'].map(status => (
            <button
              key={status}
              className={`${styles.filterBtn} ${filter === status ? styles.active : ''}`}
              onClick={() => setFilter(status)}
            >
              {status.charAt(0).toUpperCase() + status.slice(1)}
            </button>
          ))}
        </div>

        <Table columns={columns} data={filteredOrders} />
      </Card>
    </div>
  );
}
