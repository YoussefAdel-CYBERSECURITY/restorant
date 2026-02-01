'use client';
import { useState } from 'react';
import Card from '@/components/UI/Card';
import Button from '@/components/UI/Button';
import { orders, employees } from '@/lib/data';
import styles from './page.module.css';

export default function ReportsPage() {
  const totalRevenue = orders.reduce((sum, o) => sum + o.total, 0);
  const avgOrderValue = totalRevenue / orders.length;

  const reports = [
    { title: 'Sales Report', description: 'Daily, weekly, and monthly sales', icon: '💰' },
    { title: 'Employee Performance', description: 'Track employee productivity', icon: '📊' },
    { title: 'Inventory Report', description: 'Stock levels and usage', icon: '📦' },
    { title: 'Customer Analytics', description: 'Customer behavior insights', icon: '👥' },
  ];

  return (
    <div>
      <h1 className={styles.title}>Reports & Analytics</h1>

      <div className={styles.statsGrid}>
        <Card title="Total Revenue">
          <div className={styles.statValue}>${totalRevenue.toFixed(2)}</div>
        </Card>
        <Card title="Total Orders">
          <div className={styles.statValue}>{orders.length}</div>
        </Card>
        <Card title="Avg Order Value">
          <div className={styles.statValue}>${avgOrderValue.toFixed(2)}</div>
        </Card>
        <Card title="Active Staff">
          <div className={styles.statValue}>{employees.length}</div>
        </Card>
      </div>

      <div className={styles.reportsGrid}>
        {reports.map((report, idx) => (
          <Card key={idx}>
            <div className={styles.reportCard}>
              <div className={styles.reportIcon}>{report.icon}</div>
              <h3>{report.title}</h3>
              <p className={styles.reportDesc}>{report.description}</p>
              <Button variant="outline" size="sm">Generate Report</Button>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
