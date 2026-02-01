'use client';
import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Card from '@/components/UI/Card';
import Button from '@/components/UI/Button';
import styles from './track.module.css';

export default function TrackOrder() {
  const params = useParams();
  const router = useRouter();
  const [order, setOrder] = useState(null);

  useEffect(() => {
    const orders = JSON.parse(localStorage.getItem('customerOrders') || '[]');
    const foundOrder = orders.find(o => o.id === Number(params.id));
    setOrder(foundOrder);
  }, [params.id]);

  if (!order) {
    return (
      <div className={styles.container}>
        <div className={styles.notFound}>
          <h2>Order not found</h2>
          <Button onClick={() => router.push('/customer/orders')}>
            Back to Orders
          </Button>
        </div>
      </div>
    );
  }

  const statuses = [
    { key: 'pending', label: 'Order Placed', icon: '📝' },
    { key: 'preparing', label: 'Preparing', icon: '👨‍🍳' },
    { key: 'ready', label: 'Ready', icon: '✓' },
    { key: 'delivered', label: 'Delivered', icon: '🎉' },
  ];

  const currentIndex = statuses.findIndex(s => s.key === order.status);

  return (
    <div className={styles.container}>
      <h1 className={styles.title}>Track Order #{order.id}</h1>

      <div className={styles.trackingContent}>
          <div className={styles.orderInfo}>
            <div className={styles.infoItem}>
              <span className={styles.infoLabel}>Order Date:</span>
              <span>{new Date(order.timestamp).toLocaleString()}</span>
            </div>
            <div className={styles.infoItem}>
              <span className={styles.infoLabel}>Table Number:</span>
              <span>#{order.tableNumber}</span>
            </div>
            <div className={styles.infoItem}>
              <span className={styles.infoLabel}>Total Amount:</span>
              <span className={styles.amount}>${order.total.toFixed(2)}</span>
            </div>
          </div>

          <div className={styles.timeline}>
            {statuses.map((status, idx) => (
              <div 
                key={status.key} 
                className={`${styles.timelineItem} ${idx <= currentIndex ? styles.completed : ''}`}
              >
                <div className={styles.timelineIcon}>
                  {status.icon}
                </div>
                <div className={styles.timelineContent}>
                  <h3>{status.label}</h3>
                  {idx === currentIndex && (
                    <p className={styles.currentStatus}>Current Status</p>
                  )}
                  {idx < currentIndex && (
                    <p className={styles.completedStatus}>Completed</p>
                  )}
                </div>
                {idx < statuses.length - 1 && (
                  <div className={`${styles.timelineLine} ${idx < currentIndex ? styles.completed : ''}`} />
                )}
              </div>
            ))}
          </div>

          <div className={styles.orderItems}>
            <h3>Order Items</h3>
            {order.items.map((item, idx) => (
              <div key={idx} className={styles.item}>
                <span>{item.name} x{item.quantity}</span>
                <span>${(item.price * item.quantity).toFixed(2)}</span>
              </div>
            ))}
          </div>

          <div className={styles.actions}>
            <Button variant="outline" onClick={() => router.push('/customer/orders')}>
              Back to Orders
            </Button>
            <Button onClick={() => router.push(`/customer/invoice/${order.id}`)}>
              View Invoice
            </Button>
          </div>
        </div>
    </div>
  );
}
