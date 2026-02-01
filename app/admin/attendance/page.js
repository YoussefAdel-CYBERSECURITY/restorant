'use client';
import { useState } from 'react';
import { attendance, employees } from '@/lib/data';
import styles from './attendance.module.css';

export default function AttendancePage() {
  const [selectedDate, setSelectedDate] = useState('2025-12-19');

  const attendanceData = attendance.filter(a => a.date === selectedDate);

  const calculateHours = (checkIn, checkOut) => {
    if (!checkIn || !checkOut) return 'N/A';
    const [inH, inM] = checkIn.split(':').map(Number);
    const [outH, outM] = checkOut.split(':').map(Number);
    const hours = (outH * 60 + outM - inH * 60 - inM) / 60;
    return hours.toFixed(1) + 'h';
  };

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <div>
          <h1>Attendance Management</h1>
          <p className={styles.subtitle}>Track employee attendance</p>
        </div>
        <input
          type="date"
          value={selectedDate}
          onChange={(e) => setSelectedDate(e.target.value)}
          className={styles.dateInput}
        />
      </div>

      {/* Stats Cards */}
      <div className={styles.statsRow}>
        <div className={styles.statCard} style={{ borderLeft: '4px solid #10b981' }}>
          <div className={styles.statIcon} style={{ background: '#d1fae5', color: '#10b981' }}>✓</div>
          <div className={styles.statContent}>
            <div className={styles.statValue}>{attendanceData.filter(a => a.status === 'present').length}</div>
            <div className={styles.statLabel}>Present</div>
          </div>
        </div>
        <div className={styles.statCard} style={{ borderLeft: '4px solid #ef4444' }}>
          <div className={styles.statIcon} style={{ background: '#fee2e2', color: '#ef4444' }}>✗</div>
          <div className={styles.statContent}>
            <div className={styles.statValue}>{employees.length - attendanceData.length}</div>
            <div className={styles.statLabel}>Absent</div>
          </div>
        </div>
        <div className={styles.statCard} style={{ borderLeft: '4px solid #f59e0b' }}>
          <div className={styles.statIcon} style={{ background: '#fef3c7', color: '#f59e0b' }}>⏰</div>
          <div className={styles.statContent}>
            <div className={styles.statValue}>0</div>
            <div className={styles.statLabel}>Late</div>
          </div>
        </div>
        <div className={styles.statCard} style={{ borderLeft: '4px solid #3b82f6' }}>
          <div className={styles.statIcon} style={{ background: '#dbeafe', color: '#3b82f6' }}>👥</div>
          <div className={styles.statContent}>
            <div className={styles.statValue}>{employees.length}</div>
            <div className={styles.statLabel}>Total Employees</div>
          </div>
        </div>
      </div>

      {/* Attendance Grid */}
      <div className={styles.attendanceGrid}>
        {attendanceData.map(record => {
          const employee = employees.find(e => e.id === record.employeeId);
          return (
            <div key={record.id} className={styles.attendanceCard}>
              <div className={styles.employeeHeader}>
                <div className={styles.employeeAvatar}>
                  {employee?.name.charAt(0) || '?'}
                </div>
                <div>
                  <h3>{employee?.name || 'Unknown'}</h3>
                  <p className={styles.role}>{employee?.role.toUpperCase() || 'N/A'}</p>
                </div>
                <div className={`${styles.statusBadge} ${record.status === 'present' ? styles.present : styles.absent}`}>
                  {record.status === 'present' ? '✓ Present' : '✗ Absent'}
                </div>
              </div>

              <div className={styles.timeInfo}>
                <div className={styles.timeItem}>
                  <span className={styles.timeLabel}>Check In</span>
                  <span className={styles.timeValue}>{record.checkIn || '--:--'}</span>
                </div>
                <div className={styles.timeDivider}></div>
                <div className={styles.timeItem}>
                  <span className={styles.timeLabel}>Check Out</span>
                  <span className={styles.timeValue}>{record.checkOut || '--:--'}</span>
                </div>
                <div className={styles.timeDivider}></div>
                <div className={styles.timeItem}>
                  <span className={styles.timeLabel}>Total Hours</span>
                  <span className={styles.timeValue}>{calculateHours(record.checkIn, record.checkOut)}</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {attendanceData.length === 0 && (
        <div className={styles.emptyState}>
          <div className={styles.emptyIcon}>📅</div>
          <h3>No attendance records</h3>
          <p>No attendance data found for the selected date</p>
        </div>
      )}
    </div>
  );
}
