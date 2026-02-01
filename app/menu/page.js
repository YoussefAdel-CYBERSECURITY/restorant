'use client';
import { useState } from 'react';
import Card from '@/components/UI/Card';
import Button from '@/components/UI/Button';
import { menuItems } from '@/lib/data';
import styles from './page.module.css';

export default function MenuPage() {
  const [items, setItems] = useState(menuItems);
  const categories = [...new Set(items.map(i => i.category))];

  return (
    <div>
      <div className={styles.header}>
        <h1>Menu Management</h1>
        <Button>+ Add Item</Button>
      </div>

      {categories.map(category => (
        <Card key={category} title={category}>
          <div className={styles.grid}>
            {items.filter(i => i.category === category).map(item => (
              <div key={item.id} className={styles.menuItem}>
                <div className={styles.itemInfo}>
                  <h3 className={styles.itemName}>{item.name}</h3>
                  <p className={styles.itemPrice}>${item.price}</p>
                </div>
                <div className={styles.itemActions}>
                  <span className={`${styles.status} ${item.available ? styles.available : styles.unavailable}`}>
                    {item.available ? '✓ Available' : '✗ Unavailable'}
                  </span>
                  <Button variant="outline" size="sm">Edit</Button>
                </div>
              </div>
            ))}
          </div>
        </Card>
      ))}
    </div>
  );
}
