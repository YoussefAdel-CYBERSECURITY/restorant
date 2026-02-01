'use client';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { getCurrentUser, ROLES } from '@/lib/auth';
import { branches, employees, orders } from '@/lib/data';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import styles from './admin.module.css';

export default function AdminDashboard() {
  const router = useRouter();
  const [user, setUser] = useState(null);

  useEffect(() => {
    const currentUser = getCurrentUser();
    if (!currentUser || currentUser.role !== ROLES.ADMIN) {
      router.replace('/dashboard');
      return;
    }
    setUser(currentUser);
  }, [router]);

  if (!user) return null;

  // Calculate stats
  const totalRevenue = orders.reduce((sum, o) => sum + o.total, 0);
  const todayOrders = 346;
  const todayCustomers = 221;
  const activeEmployees = 98;

  // Sales data for chart
  const salesData = [
    { week: 'Week 01', Beverages: 120, Food: 180 },
    { week: 'Week 02', Beverages: 200, Food: 150 },
    { week: 'Week 03', Beverages: 150, Food: 220 },
    { week: 'Week 04', Beverages: 280, Food: 190 },
    { week: 'Week 05', Beverages: 180, Food: 240 },
  ];

  // Customer map data
  const customerMapData = [45, 65, 75, 55, 85, 70, 60, 50, 40];

  // Best sellers
  const bestSellers = [
    {
      name: 'Spinach with Roasted Crab',
      price: 6.73,
      likes: 2946,
      rating: 4.729,
      image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=300&h=200&fit=crop'
    },
    {
      name: 'Chicken Teriyaki Khas Haji Muhidin Malang',
      price: 6.73,
      likes: 2946,
      rating: 4.729,
      image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=300&h=200&fit=crop'
    }
  ];

  const CircularProgress = ({ value, max, label, color }) => {
    const percentage = (value / max) * 100;
    const circumference = 2 * Math.PI * 45;
    const strokeDashoffset = circumference - (percentage / 100) * circumference;

    return (
      <div className={styles.circularProgress}>
        <svg width="120" height="120" viewBox="0 0 120 120">
          <circle
            cx="60"
            cy="60"
            r="45"
            fill="none"
            stroke="#f3f4f6"
            strokeWidth="10"
          />
          <circle
            cx="60"
            cy="60"
            r="45"
            fill="none"
            stroke={color}
            strokeWidth="10"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            strokeLinecap="round"
            transform="rotate(-90 60 60)"
            style={{ transition: 'stroke-dashoffset 1s ease' }}
          />
        </svg>
        <div className={styles.progressContent}>
          <div className={styles.progressValue}>{value}</div>
          <div className={styles.progressLabel}>{label}</div>
        </div>
      </div>
    );
  };

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h1>Analytics</h1>
        <span className={styles.breadcrumb}>Analytics / Analytics</span>
      </div>

      {/* Stats Cards with Circular Progress */}
      <div className={styles.statsRow}>
        <div className={styles.statCard}>
          <CircularProgress value={todayOrders} max={500} label="Menus Today" color="#ff6b6b" />
        </div>
        <div className={styles.statCard}>
          <CircularProgress value={todayCustomers} max={300} label="Customer Today" color="#ff6b6b" />
        </div>
        <div className={styles.statCard}>
          <CircularProgress value={totalRevenue.toFixed(2)} max={1000} label="Total Revenue" color="#ff6b6b" />
        </div>
        <div className={styles.statCard}>
          <CircularProgress value={activeEmployees} max={150} label="Employees" color="#ff6b6b" />
        </div>
      </div>

      <div className={styles.mainGrid}>
        {/* Sales Statistic */}
        <div className={styles.chartCard}>
          <div className={styles.cardHeader}>
            <h3>Sales Statistic</h3>
            <select className={styles.dropdown}>
              <option>Weekly</option>
              <option>Monthly</option>
            </select>
          </div>
          <div className={styles.chartLegend}>
            <span><span className={styles.dot} style={{background: '#5b6ef5'}}></span> Beverages: 569</span>
            <span><span className={styles.dot} style={{background: '#ff6b6b'}}></span> Food: 1,567</span>
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={salesData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="week" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="Beverages" fill="#5b6ef5" radius={[8, 8, 0, 0]} />
              <Bar dataKey="Food" fill="#ff6b6b" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Customer Map */}
        <div className={styles.chartCard}>
          <h3>Customer Map</h3>
          <div className={styles.barChart}>
            {customerMapData.map((value, idx) => (
              <div key={idx} className={styles.barWrapper}>
                <div 
                  className={styles.bar} 
                  style={{ height: `${value}%`, background: '#ff6b6b' }}
                ></div>
                <span className={styles.barLabel}>{idx + 4}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Best Seller */}
        <div className={styles.bestSellerCard}>
          <h3>Best Seller Menus</h3>
          <div className={styles.bestSellerList}>
            {bestSellers.map((item, idx) => (
              <div key={idx} className={styles.bestSellerItem}>
                <img src={item.image} alt={item.name} className={styles.dishImage} />
                <div className={styles.dishInfo}>
                  <h4>{item.name}</h4>
                  <div className={styles.dishMeta}>
                    <span className={styles.price}>${item.price}</span>
                    <span className={styles.likes}>❤️ {item.likes}</span>
                    <span className={styles.rating}>📊 {item.rating}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Sales Summary */}
      <div className={styles.summaryCard}>
        <div className={styles.cardHeader}>
          <h3>Sales Summary</h3>
          <select className={styles.dropdown}>
            <option>Monthly</option>
            <option>Weekly</option>
          </select>
        </div>
        <p className={styles.summaryText}>Lorem ipsum dolor sit amet consectetur</p>
      </div>
    </div>
  );
}
