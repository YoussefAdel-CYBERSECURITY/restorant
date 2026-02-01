'use client';
import { useState } from 'react';
import { orders as initialOrders, branches, menuItems } from '@/lib/data';
import styles from './orders.module.css';

export default function OrdersPage() {
  const [orders, setOrders] = useState(initialOrders);
  const [filter, setFilter] = useState('all');

  const filteredOrders = filter === 'all' 
    ? orders 
    : orders.filter(o => o.status === filter);

  const handleStatusChange = (orderId, newStatus) => {
    setOrders(orders.map(o => 
      o.id === orderId ? { ...o, status: newStatus } : o
    ));
  };

  const getStatusColor = (status) => {
    const colors = {
      pending: '#f59e0b',
      preparing: '#3b82f6',
      ready: '#10b981',
      delivered: '#8b5cf6'
    };
    return colors[status] || '#6b7280';
  };

  const getStatusIcon = (status) => {
    const icons = {
      pending: '⏳',
      preparing: '🔥',
      ready: '✓',
      delivered: '🚚'
    };
    return icons[status] || '📦';
  };

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <div>
          <h1>Orders Management</h1>
          <p className={styles.subtitle}>Manage orders from all branches</p>
        </div>
      </div>

      {/* Stats Cards */}
      <div className={styles.statsRow}>
        <div className={styles.statCard} style={{ borderLeft: '4px solid #f59e0b' }}>
          <div className={styles.statIcon} style={{ background: '#fef3c7' }}>⏳</div>
          <div className={styles.statContent}>
            <div className={styles.statValue}>{orders.filter(o => o.status === 'pending').length}</div>
            <div className={styles.statLabel}>Pending</div>
          </div>
        </div>
        <div className={styles.statCard} style={{ borderLeft: '4px solid #3b82f6' }}>
          <div className={styles.statIcon} style={{ background: '#dbeafe' }}>🔥</div>
          <div className={styles.statContent}>
            <div className={styles.statValue}>{orders.filter(o => o.status === 'preparing').length}</div>
            <div className={styles.statLabel}>Preparing</div>
          </div>
        </div>
        <div className={styles.statCard} style={{ borderLeft: '4px solid #10b981' }}>
          <div className={styles.statIcon} style={{ background: '#d1fae5' }}>✓</div>
          <div className={styles.statContent}>
            <div className={styles.statValue}>{orders.filter(o => o.status === 'ready').length}</div>
            <div className={styles.statLabel}>Ready</div>
          </div>
        </div>
        <div className={styles.statCard} style={{ borderLeft: '4px solid #8b5cf6' }}>
          <div className={styles.statIcon} style={{ background: '#ede9fe' }}>🚚</div>
          <div className={styles.statContent}>
            <div className={styles.statValue}>{orders.filter(o => o.status === 'delivered').length}</div>
            <div className={styles.statLabel}>Delivered</div>
          </div>
        </div>
      </div>

      {/* Filter Buttons */}
      <div className={styles.filterBar}>
        {['all', 'pending', 'preparing', 'ready', 'delivered'].map(status => (
          <button
            key={status}
            onClick={() => setFilter(status)}
            className={`${styles.filterBtn} ${filter === status ? styles.active : ''}`}
          >
            {status.charAt(0).toUpperCase() + status.slice(1)}
          </button>
        ))}
      </div>

      {/* Orders Grid */}
      <div className={styles.ordersGrid}>
        {filteredOrders.map(order => (
          <div key={order.id} className={styles.orderCard}>
            <div className={styles.orderHeader}>
              <div>
                <h3>Order #{order.id}</h3>
                <p className={styles.orderTime}>{new Date(order.timestamp).toLocaleString()}</p>
              </div>
              <div className={styles.statusBadge} style={{ background: getStatusColor(order.status) }}>
                {getStatusIcon(order.status)} {order.status.toUpperCase()}
              </div>
            </div>
            
            <div className={styles.orderInfo}>
              <div className={styles.infoRow}>
                <span className={styles.infoLabel}>🏢 Branch:</span>
                <span>{branches.find(b => b.id === order.branchId)?.name || 'N/A'}</span>
              </div>
              <div className={styles.infoRow}>
                <span className={styles.infoLabel}>🪑 Table:</span>
                <span>#{order.table}</span>
              </div>
              <div className={styles.infoRow}>
                <span className={styles.infoLabel}>🍽️ Items:</span>
                <span>{order.items.length} items</span>
              </div>
              <div className={styles.infoRow}>
                <span className={styles.infoLabel}>💰 Total:</span>
                <span className={styles.totalAmount}>${order.total.toFixed(2)}</span>
              </div>
            </div>

            <div className={styles.orderActions}>
              <select
                value={order.status}
                onChange={(e) => handleStatusChange(order.id, e.target.value)}
                className={styles.statusSelect}
              >
                <option value="pending">Pending</option>
                <option value="preparing">Preparing</option>
                <option value="ready">Ready</option>
                <option value="delivered">Delivered</option>
              </select>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
