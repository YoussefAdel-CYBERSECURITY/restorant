'use client';
import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Card from '@/components/UI/Card';
import Button from '@/components/UI/Button';
import styles from './invoice.module.css';

export default function CustomerInvoice() {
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
        <Card>
          <div className={styles.notFound}>
            <h2>Order not found</h2>
            <Button onClick={() => router.push('/customer/orders')}>
              Back to Orders
            </Button>
          </div>
        </Card>
      </div>
    );
  }

  const subtotal = order.total;
  const tax = subtotal * 0.085;
  const total = subtotal + tax;

  return (
    <div className={styles.container}>
      <Card>
        <div className={styles.invoice}>
          <div className={styles.invoiceHeader}>
            <div>
              <h1>INVOICE</h1>
              <p className={styles.invoiceNumber}>Invoice #{order.id}</p>
            </div>
            <div className={styles.companyInfo}>
              <h2>RestaurantOS</h2>
              <p>123 Main Street</p>
              <p>City, State 12345</p>
              <p>Phone: (555) 123-4567</p>
            </div>
          </div>

          <div className={styles.invoiceDetails}>
            <div>
              <h3>Bill To:</h3>
              <p>Customer</p>
              <p>Table #{order.tableNumber}</p>
            </div>
            <div>
              <h3>Invoice Date:</h3>
              <p>{new Date(order.timestamp).toLocaleDateString()}</p>
              <h3 style={{ marginTop: '1rem' }}>Status:</h3>
              <p style={{ textTransform: 'capitalize' }}>{order.status}</p>
            </div>
          </div>

          <table className={styles.invoiceTable}>
            <thead>
              <tr>
                <th>Item</th>
                <th>Quantity</th>
                <th>Price</th>
                <th>Total</th>
              </tr>
            </thead>
            <tbody>
              {order.items.map((item, idx) => (
                <tr key={idx}>
                  <td>{item.name}</td>
                  <td>{item.quantity}</td>
                  <td>${item.price.toFixed(2)}</td>
                  <td>${(item.price * item.quantity).toFixed(2)}</td>
                </tr>
              ))}
            </tbody>
          </table>

          <div className={styles.invoiceTotals}>
            <div className={styles.totalRow}>
              <span>Subtotal:</span>
              <span>${subtotal.toFixed(2)}</span>
            </div>
            <div className={styles.totalRow}>
              <span>Tax (8.5%):</span>
              <span>${tax.toFixed(2)}</span>
            </div>
            <div className={styles.grandTotal}>
              <span>Total:</span>
              <span>${total.toFixed(2)}</span>
            </div>
          </div>

          <div className={styles.invoiceFooter}>
            <p>Thank you for your order!</p>
            <p className={styles.note}>This is a view-only invoice</p>
          </div>

          <div className={styles.actions}>
            <Button variant="outline" onClick={() => router.push('/customer/orders')}>
              Back to Orders
            </Button>
          </div>
        </div>
      </Card>
    </div>
  );
}
