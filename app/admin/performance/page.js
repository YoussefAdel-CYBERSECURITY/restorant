'use client';
import { useState } from 'react';
import { employees } from '@/lib/data';
import styles from './performance.module.css';

export default function PerformancePage() {
  const performanceData = employees.map(emp => ({
    ...emp,
    points: Math.floor(Math.random() * 100) + 50,
    ordersCompleted: Math.floor(Math.random() * 50) + 10,
    rating: (Math.random() * 2 + 3).toFixed(1),
    attendance: Math.floor(Math.random() * 20) + 80,
  })).sort((a, b) => b.points - a.points);

  const topPerformer = performanceData[0];
  const avgPoints = Math.floor(performanceData.reduce((sum, p) => sum + p.points, 0) / performanceData.length);
  const avgRating = (performanceData.reduce((sum, p) => sum + parseFloat(p.rating), 0) / performanceData.length).toFixed(1);
  const avgAttendance = Math.floor(performanceData.reduce((sum, p) => sum + p.attendance, 0) / performanceData.length);

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <div>
          <h1>Performance & Points</h1>
          <p className={styles.subtitle}>Track employee performance and rankings</p>
        </div>
      </div>

      {/* Top Performer Card */}
      <div className={styles.topPerformerSection}>
        <div className={styles.topPerformerCard}>
          <div className={styles.crownIcon}>👑</div>
          <h2>Top Performer</h2>
          <div className={styles.performerAvatar}>
            {topPerformer.name.charAt(0)}
          </div>
          <h3>{topPerformer.name}</h3>
          <p className={styles.performerRole}>{topPerformer.role.toUpperCase()}</p>
          <div className={styles.performerPoints}>{topPerformer.points} Points</div>
          <div className={styles.performerStats}>
            <div className={styles.performerStat}>
              <span className={styles.statIcon}>🍽️</span>
              <span className={styles.statValue}>{topPerformer.ordersCompleted}</span>
              <span className={styles.statLabel}>Orders</span>
            </div>
            <div className={styles.performerStat}>
              <span className={styles.statIcon}>⭐</span>
              <span className={styles.statValue}>{topPerformer.rating}</span>
              <span className={styles.statLabel}>Rating</span>
            </div>
            <div className={styles.performerStat}>
              <span className={styles.statIcon}>📅</span>
              <span className={styles.statValue}>{topPerformer.attendance}%</span>
              <span className={styles.statLabel}>Attendance</span>
            </div>
          </div>
        </div>

        {/* Stats Cards */}
        <div className={styles.statsColumn}>
          <div className={styles.statCard} style={{ borderLeft: '4px solid #667eea' }}>
            <div className={styles.statIcon} style={{ background: '#e0e7ff', color: '#667eea' }}>📊</div>
            <div className={styles.statContent}>
              <div className={styles.statValue}>{avgPoints}</div>
              <div className={styles.statLabel}>Average Points</div>
            </div>
          </div>
          <div className={styles.statCard} style={{ borderLeft: '4px solid #f59e0b' }}>
            <div className={styles.statIcon} style={{ background: '#fef3c7', color: '#f59e0b' }}>⭐</div>
            <div className={styles.statContent}>
              <div className={styles.statValue}>{avgRating}</div>
              <div className={styles.statLabel}>Average Rating</div>
            </div>
          </div>
          <div className={styles.statCard} style={{ borderLeft: '4px solid #10b981' }}>
            <div className={styles.statIcon} style={{ background: '#d1fae5', color: '#10b981' }}>📅</div>
            <div className={styles.statContent}>
              <div className={styles.statValue}>{avgAttendance}%</div>
              <div className={styles.statLabel}>Average Attendance</div>
            </div>
          </div>
        </div>
      </div>

      {/* Leaderboard */}
      <div className={styles.leaderboardCard}>
        <h2>Performance Leaderboard</h2>
        <div className={styles.leaderboard}>
          {performanceData.map((employee, idx) => (
            <div key={employee.id} className={styles.leaderboardItem}>
              <div className={styles.rank} style={{
                background: idx === 0 ? 'linear-gradient(135deg, #fbbf24 0%, #f59e0b 100%)' :
                           idx === 1 ? 'linear-gradient(135deg, #d1d5db 0%, #9ca3af 100%)' :
                           idx === 2 ? 'linear-gradient(135deg, #fca5a5 0%, #f87171 100%)' :
                           '#f3f4f6',
                color: idx < 3 ? 'white' : '#6b7280'
              }}>
                #{idx + 1}
              </div>
              <div className={styles.employeeAvatar}>
                {employee.name.charAt(0)}
              </div>
              <div className={styles.employeeDetails}>
                <h4>{employee.name}</h4>
                <p>{employee.role.toUpperCase()}</p>
              </div>
              <div className={styles.performanceMetrics}>
                <div className={styles.metric}>
                  <span className={styles.metricLabel}>Points</span>
                  <span className={styles.metricValue} style={{ color: '#667eea' }}>{employee.points}</span>
                </div>
                <div className={styles.metric}>
                  <span className={styles.metricLabel}>Orders</span>
                  <span className={styles.metricValue}>{employee.ordersCompleted}</span>
                </div>
                <div className={styles.metric}>
                  <span className={styles.metricLabel}>Rating</span>
                  <span className={styles.metricValue}>⭐ {employee.rating}</span>
                </div>
                <div className={styles.metric}>
                  <span className={styles.metricLabel}>Attendance</span>
                  <span className={styles.metricValue}>{employee.attendance}%</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
