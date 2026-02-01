'use client';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Card from '@/components/UI/Card';
import Button from '@/components/UI/Button';
import { cartStore } from '@/lib/cartStore';
import styles from './cart.module.css';

export default function CustomerCart() {
  const router = useRouter();
  const [cart, setCart] = useState([]);
  const [tableNumber, setTableNumber] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    setCart(cartStore.getCart());
  }, []);

  const handleUpdateQuantity = (itemId, quantity) => {
    const updatedCart = cartStore.updateQuantity(itemId, quantity);
    setCart(updatedCart);
  };

  const handleRemoveItem = (itemId) => {
    const updatedCart = cartStore.removeItem(itemId);
    setCart(updatedCart);
  };

  const handleConfirmOrder = () => {
    if (!tableNumber || tableNumber.trim() === '') {
      setError('Please enter your table number before confirming the order');
      return;
    }

    if (cart.length === 0) {
      setError('Your cart is empty');
      return;
    }

    setError('');

    // Create order
    const order = {
      id: Date.now(),
      items: cart,
      tableNumber,
      total: cartStore.getTotal(),
      status: 'pending',
      timestamp: new Date().toISOString(),
    };

    // Store order in localStorage
    const orders = JSON.parse(localStorage.getItem('customerOrders') || '[]');
    orders.push(order);
    localStorage.setItem('customerOrders', JSON.stringify(orders));

    // Clear cart
    cartStore.clearCart();
    
    alert('Order placed successfully!');
    router.push(`/customer/invoice/${order.id}`);
  };

  const total = cartStore.getTotal();
  const tax = total * 0.085;
  const grandTotal = total + tax;

  if (cart.length === 0) {
    return (
      <div className={styles.container}>
        <div className={styles.emptyCart}>
          <div className={styles.emptyIcon}>🛒</div>
          <h2>Your cart is empty</h2>
          <p>Add some delicious items from our menu</p>
          <Button onClick={() => router.push('/customer/menu')}>
            Browse Menu
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.container}>
      <h1 className={styles.title}>Shopping Cart</h1>

      <div className={styles.grid}>
        <div className={styles.cartItems}>
          <div className={styles.cartCard}>
            {cart.map(item => (
              <div key={item.id} className={styles.cartItem}>
                <div className={styles.itemInfo}>
                  <h3 className={styles.itemName}>{item.name}</h3>
                  <p className={styles.itemPrice}>${item.price.toFixed(2)}</p>
                </div>
                <div className={styles.itemActions}>
                  <div className={styles.quantityControl}>
                    <button
                      onClick={() => handleUpdateQuantity(item.id, item.quantity - 1)}
                      className={styles.quantityBtn}
                    >
                      -
                    </button>
                    <span className={styles.quantity}>{item.quantity}</span>
                    <button
                      onClick={() => handleUpdateQuantity(item.id, item.quantity + 1)}
                      className={styles.quantityBtn}
                    >
                      +
                    </button>
                  </div>
                  <span className={styles.itemTotal}>
                    ${(item.price * item.quantity).toFixed(2)}
                  </span>
                  <button
                    onClick={() => handleRemoveItem(item.id)}
                    className={styles.removeBtn}
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className={styles.orderSummary}>
          <div className={styles.summaryCard}>
            <h2 className={styles.summaryTitle}>Order Summary</h2>
            
            <div className={styles.summaryContent}>
              <div className={styles.tableInput}>
                <label className={styles.label}>Table Number *</label>
                <input
                  type="text"
                  value={tableNumber}
                  onChange={(e) => {
                    setTableNumber(e.target.value);
                    setError('');
                  }}
                  placeholder="Enter table number"
                  className={`${styles.input} ${error ? styles.inputError : ''}`}
                />
                {error && (
                  <div className={styles.errorMessage}>
                    <span className={styles.errorIcon}>⚠️</span>
                    {error}
                  </div>
                )}
              </div>

              <div className={styles.summaryRow}>
                <span>Subtotal</span>
                <span>${total.toFixed(2)}</span>
              </div>
              <div className={styles.summaryRow}>
                <span>Tax (8.5%)</span>
                <span>${tax.toFixed(2)}</span>
              </div>
              <div className={styles.summaryTotal}>
                <span>Total</span>
                <span>${grandTotal.toFixed(2)}</span>
              </div>

              <button onClick={handleConfirmOrder} className={styles.confirmBtn}>
                Confirm Order
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
