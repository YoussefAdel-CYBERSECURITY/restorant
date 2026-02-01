'use client';
import { useState } from 'react';
import { orders, employees, branches } from '@/lib/data';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line } from 'recharts';
import styles from './reports.module.css';

export default function ReportsPage() {
  const [reportType, setReportType] = useState('sales');
  const [dateRange, setDateRange] = useState('month');

  const totalRevenue = orders.reduce((sum, o) => sum + o.total, 0);
  const avgOrderValue = totalRevenue / orders.length;

  // Sales data for line chart
  const salesData = [
    { day: 'Mon', revenue: 1200 },
    { day: 'Tue', revenue: 1900 },
    { day: 'Wed', revenue: 1500 },
    { day: 'Thu', revenue: 2100 },
    { day: 'Fri', revenue: 2400 },
    { day: 'Sat', revenue: 2800 },
    { day: 'Sun', revenue: 2200 },
  ];

  // Order status data for pie chart
  const orderStatusData = [
    { name: 'Pending', value: orders.filter(o => o.status === 'pending').length, color: '#f59e0b' },
    { name: 'Preparing', value: orders.filter(o => o.status === 'preparing').length, color: '#3b82f6' },
    { name: 'Ready', value: orders.filter(o => o.status === 'ready').length, color: '#10b981' },
    { name: 'Delivered', value: orders.filter(o => o.status === 'delivered').length, color: '#8b5cf6' },
  ];

  // Branch performance data
  const branchData = branches.map(branch => {
    const branchOrders = orders.filter(o => o.branchId === branch.id);
    const branchRevenue = branchOrders.reduce((sum, o) => sum + o.total, 0);
    return {
      name: branch.name.split(' ')[0],
      orders: branchOrders.length,
      revenue: branchRevenue,
      employees: employees.filter(e => e.branchId === branch.id).length
    };
  });

  const handleGenerateReport = () => {
    alert(`Generating ${reportType} report for ${dateRange}...`);
  };

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <div>
          <h1>Reports & Analytics</h1>
          <p className={styles.subtitle}>Generate and view system reports</p>
        </div>
        <button onClick={handleGenerateReport} className={styles.generateBtn}>
          📊 Generate Report
        </button>
      </div>

      {/* Stats Cards */}
      <div className={styles.statsRow}>
        <div className={styles.statCard} style={{ borderLeft: '4px solid #10b981' }}>
          <div className={styles.statIcon} style={{ background: '#d1fae5', color: '#10b981' }}>💰</div>
          <div className={styles.statContent}>
            <div className={styles.statValue}>${totalRevenue.toFixed(2)}</div>
            <div className={styles.statLabel}>Total Revenue</div>
          </div>
        </div>
        <div className={styles.statCard} style={{ borderLeft: '4px solid #3b82f6' }}>
          <div className={styles.statIcon} style={{ background: '#dbeafe', color: '#3b82f6' }}>🍽️</div>
          <div className={styles.statContent}>
            <div className={styles.statValue}>{orders.length}</div>
            <div className={styles.statLabel}>Total Orders</div>
          </div>
        </div>
        <div className={styles.statCard} style={{ borderLeft: '4px solid #f59e0b' }}>
          <div className={styles.statIcon} style={{ background: '#fef3c7', color: '#f59e0b' }}>📊</div>
          <div className={styles.statContent}>
            <div className={styles.statValue}>${avgOrderValue.toFixed(2)}</div>
            <div className={styles.statLabel}>Avg Order Value</div>
          </div>
        </div>
        <div className={styles.statCard} style={{ borderLeft: '4px solid #8b5cf6' }}>
          <div className={styles.statIcon} style={{ background: '#ede9fe', color: '#8b5cf6' }}>🏢</div>
          <div className={styles.statContent}>
            <div className={styles.statValue}>{branches.length}</div>
            <div className={styles.statLabel}>Active Branches</div>
          </div>
        </div>
      </div>

      {/* Filter Section */}
      <div className={styles.filterSection}>
        <div className={styles.filterGroup}>
          <label>Report Type</label>
          <div className={styles.filterButtons}>
            {['sales', 'employees', 'inventory', 'customer'].map(type => (
              <button
                key={type}
                onClick={() => setReportType(type)}
                className={`${styles.filterBtn} ${reportType === type ? styles.active : ''}`}
              >
                {type.charAt(0).toUpperCase() + type.slice(1)}
              </button>
            ))}
          </div>
        </div>
        <div className={styles.filterGroup}>
          <label>Date Range</label>
          <div className={styles.filterButtons}>
            {['today', 'week', 'month', 'year'].map(range => (
              <button
                key={range}
                onClick={() => setDateRange(range)}
                className={`${styles.filterBtn} ${dateRange === range ? styles.active : ''}`}
              >
                {range.charAt(0).toUpperCase() + range.slice(1)}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Charts Grid */}
      <div className={styles.chartsGrid}>
        {/* Revenue Trend */}
        <div className={styles.chartCard}>
          <h3>Revenue Trend</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={salesData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="day" />
              <YAxis />
              <Tooltip />
              <Line type="monotone" dataKey="revenue" stroke="#667eea" strokeWidth={3} dot={{ fill: '#667eea', r: 5 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Order Status Distribution */}
        <div className={styles.chartCard}>
          <h3>Order Status Distribution</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={orderStatusData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                outerRadius={100}
                fill="#8884d8"
                dataKey="value"
              >
                {orderStatusData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Branch Performance */}
        <div className={styles.chartCard} style={{ gridColumn: 'span 2' }}>
          <h3>Branch Performance</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={branchData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="orders" fill="#3b82f6" radius={[8, 8, 0, 0]} />
              <Bar dataKey="revenue" fill="#10b981" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Branch Details */}
      <div className={styles.branchDetailsCard}>
        <h3>Branch Details</h3>
        <div className={styles.branchGrid}>
          {branches.map(branch => {
            const branchOrders = orders.filter(o => o.branchId === branch.id);
            const branchRevenue = branchOrders.reduce((sum, o) => sum + o.total, 0);
            const branchEmployees = employees.filter(e => e.branchId === branch.id);

            return (
              <div key={branch.id} className={styles.branchCard}>
                <div className={styles.branchIcon}>🏢</div>
                <h4>{branch.name}</h4>
                <p className={styles.branchAddress}>{branch.address}</p>
                <div className={styles.branchStats}>
                  <div className={styles.branchStat}>
                    <span className={styles.branchStatValue}>{branchOrders.length}</span>
                    <span className={styles.branchStatLabel}>Orders</span>
                  </div>
                  <div className={styles.branchStat}>
                    <span className={styles.branchStatValue}>{branchEmployees.length}</span>
                    <span className={styles.branchStatLabel}>Staff</span>
                  </div>
                  <div className={styles.branchStat}>
                    <span className={styles.branchStatValue}>${branchRevenue.toFixed(0)}</span>
                    <span className={styles.branchStatLabel}>Revenue</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
