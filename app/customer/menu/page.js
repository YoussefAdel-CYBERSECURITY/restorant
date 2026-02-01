'use client';
import { useState } from 'react';
import { cartStore } from '@/lib/cartStore';
import styles from './menu.module.css';

export default function CustomerMenu() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [orderedItems, setOrderedItems] = useState([]);

  const menuItems = [
    { 
      id: 1, 
      name: 'PRAWN FRIES', 
      category: 'Main',
      description: 'Straight from the wok spicy topper with rice, prawns and bacon',
      price: 50,
      image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=600&h=400&fit=crop',
      badge: 'MUST TRY',
      badgeColor: '#ef4444',
      rating: 4
    },
    { 
      id: 2, 
      name: 'ASPARAGUS STIR-FRY', 
      category: 'Appetizer',
      description: 'Straight from the wok spicy topper with rice, prawns and bacon',
      price: 90,
      image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=600&h=400&fit=crop',
      badge: null,
      rating: 4
    },
    { 
      id: 3, 
      name: 'BEEF ROASTED BBQ', 
      category: 'Main',
      description: 'Straight from the wok spicy topper with rice, prawns and bacon',
      price: 90,
      image: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=600&h=400&fit=crop',
      badge: 'POPULAR',
      badgeColor: '#f59e0b',
      rating: 4
    },
    { 
      id: 4, 
      name: 'Margherita Pizza', 
      category: 'Main',
      description: 'Fresh mozzarella, tomato sauce, and basil',
      price: 12.99,
      image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=600&h=400&fit=crop',
      badge: null,
      rating: 5
    },
    { 
      id: 5, 
      name: 'Caesar Salad', 
      category: 'Appetizer',
      description: 'Crisp romaine lettuce with parmesan',
      price: 8.99,
      image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=600&h=400&fit=crop',
      badge: null,
      rating: 4
    },
    { 
      id: 6, 
      name: 'Grilled Salmon', 
      category: 'Main',
      description: 'Fresh Atlantic salmon with herbs',
      price: 18.99,
      image: 'https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=600&h=400&fit=crop',
      badge: 'CHEF SPECIAL',
      badgeColor: '#10b981',
      rating: 5
    },
    { 
      id: 7, 
      name: 'Chocolate Cake', 
      category: 'Dessert',
      description: 'Rich chocolate layer cake',
      price: 6.99,
      image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=600&h=400&fit=crop',
      badge: null,
      rating: 5
    },
    { 
      id: 8, 
      name: 'Pasta Carbonara', 
      category: 'Main',
      description: 'Creamy pasta with bacon and parmesan',
      price: 14.99,
      image: 'https://images.unsplash.com/photo-1612874742237-6526221588e3?w=600&h=400&fit=crop',
      badge: null,
      rating: 4
    },
  ];

  const categories = ['All', 'Main', 'Appetizer', 'Dessert'];

  const filteredItems = selectedCategory === 'All'
    ? menuItems
    : menuItems.filter(i => i.category === selectedCategory);

  const handleAddToCart = (item) => {
    cartStore.addItem(item);
    setOrderedItems([...orderedItems, item.id]);
  };

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h1 className={styles.title}>Our Menu</h1>
        <p className={styles.subtitle}>Choose from our delicious selection</p>
      </div>

      <div className={styles.categories}>
        {categories.map(category => (
          <button
            key={category}
            onClick={() => setSelectedCategory(category)}
            className={`${styles.categoryBtn} ${selectedCategory === category ? styles.active : ''}`}
          >
            {category}
          </button>
        ))}
      </div>

      <div className={styles.menuGrid}>
        {filteredItems.map(item => (
          <div key={item.id} className={styles.menuCard}>
            {item.badge && (
              <div className={styles.badge} style={{ background: item.badgeColor }}>
                {item.badge}
              </div>
            )}
            <div className={styles.imageWrapper}>
              <img src={item.image} alt={item.name} className={styles.foodImage} />
            </div>
            <div className={styles.cardContent}>
              <div className={styles.iconBadge}>🍽️</div>
              <h3 className={styles.dishName}>{item.name}</h3>
              <p className={styles.dishCategory}>{item.category}</p>
              <p className={styles.dishDescription}>{item.description}</p>
              <div className={styles.cardFooter}>
                <button 
                  className={`${styles.orderBtn} ${orderedItems.includes(item.id) ? styles.ordered : ''}`}
                  onClick={() => handleAddToCart(item)}
                  disabled={orderedItems.includes(item.id)}
                >
                  {orderedItems.includes(item.id) ? 'ORDERED' : 'ORDER NOW'}
                </button>
                <div className={styles.rating}>
                  {'⭐'.repeat(item.rating)}
                  {'☆'.repeat(5 - item.rating)}
                </div>
              </div>
              <div className={styles.priceTag}>${item.price}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
