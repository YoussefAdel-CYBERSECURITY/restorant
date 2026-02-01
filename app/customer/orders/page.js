'use client';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Card from '@/components/UI/Card';
import Badge from '@/components/UI/Badge';
import Button from '@/components/UI/Button';
import styles from './orders.module.css';

export default function CustomerOrders() {
  const router = useRouter();
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    const storedOrders = JSON.parse(localStorage.getItem('customerOrders') || '[]');
    setOrders(storedOrders.reverse());
  }, []);

  const getStatusVariant = (status) => {
    const variants = {
      pending: 'warning',
      preparing: 'info',
      ready: 'success',
      delivered: 'default'
    };
    return variants[status] || 'default';
  };

  if (orders.length === 0) {
    return (
      <div className={styles.container}>
        <div className={styles.emptyState}>
          <div className={styles.emptyIcon}>📦</div>
          <h2>No orders yet</h2>
          <p>Start ordering from our delicious menu</p>
          <Button onClick={() => router.push('/customer/menu')}>
            Browse Menu
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.container}>
      <h1 className={styles.title}>My Orders</h1>

      <div className={styles.ordersList}>
        {orders.map(order => (
          <div key={order.id} className={styles.orderCard}>
              <div className={styles.orderHeader}>
                <div>
                  <h3>Order #{order.id}</h3>
                  <p className={styles.orderDate}>
                    {new Date(order.timestamp).toLocaleString()}
                  </p>
                </div>
                <Badge variant={getStatusVariant(order.status)}>
                  {order.status}
                </Badge>
              </div>

              <div className={styles.orderItems}>
                {order.items.map((item, idx) => (
                  <div key={idx} className={styles.orderItem}>
                    <span>{item.name} x{item.quantity}</span>
                    <span>${(item.price * item.quantity).toFixed(2)}</span>
                  </div>
                ))}
              </div>

              <div className={styles.orderFooter}>
                <div className={styles.orderTotal}>
                  <span>Total:</span>
                  <span className={styles.totalAmount}>${order.total.toFixed(2)}</span>
                </div>
                <div className={styles.orderActions}>
                  <Button 
                    size="sm" 
                    variant="outline"
                    onClick={() => router.push(`/customer/track/${order.id}`)}
                  >
                    Track Order
                  </Button>
                  <Button 
                    size="sm"
                    onClick={() => router.push(`/customer/invoice/${order.id}`)}
                  >
                    View Invoice
                  </Button>
                </div>
              </div>
            </div>
        ))}
      </div>
    </div>
  );
}
