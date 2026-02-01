'use client';
import { useState } from 'react';
import Card from '@/components/UI/Card';
import Button from '@/components/UI/Button';
import { menuItems } from '@/lib/data';
import styles from './page.module.css';

export default function QROrderPage() {
  const [cart, setCart] = useState([]);
  const [tableNumber, setTableNumber] = useState('');

  const addToCart = (item) => {
    setCart([...cart, { ...item, quantity: 1 }]);
  };

  const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  return (
    <div className={styles.container}>
      <div className={styles.menu}>
        <h1>Order Menu</h1>
        <input
          type="number"
          placeholder="Table Number"
          className={styles.tableInput}
          value={tableNumber}
          onChange={(e) => setTableNumber(e.target.value)}
        />

        <div className={styles.menuGrid}>
          {menuItems.map(item => (
            <Card key={item.id}>
              <div className={styles.menuItem}>
                <h3>{item.name}</h3>
                <p className={styles.category}>{item.category}</p>
                <div className={styles.itemFooter}>
                  <span className={styles.price}>${item.price}</span>
                  <Button size="sm" onClick={() => addToCart(item)}>
                    Add +
                  </Button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>

      <div className={styles.cart}>
        <Card title="Your Order">
          {cart.length === 0 ? (
            <p className={styles.emptyCart}>Cart is empty</p>
          ) : (
            <>
              <div className={styles.cartItems}>
                {cart.map((item, idx) => (
                  <div key={idx} className={styles.cartItem}>
                    <span>{item.name}</span>
                    <span>${item.price}</span>
                  </div>
                ))}
              </div>
              <div className={styles.total}>
                <span>Total:</span>
                <span>${total.toFixed(2)}</span>
              </div>
              <Button variant="success">Place Order</Button>
            </>
          )}
        </Card>
      </div>
    </div>
  );
}
