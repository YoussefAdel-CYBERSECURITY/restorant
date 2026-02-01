'use client';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Card from '@/components/UI/Card';
import Table from '@/components/UI/Table';
import Badge from '@/components/UI/Badge';
import { getCurrentUser, ROLES } from '@/lib/auth';
import { attendance, employees } from '@/lib/data';
import styles from '../manager.module.css';

export default function ManagerAttendancePage() {
  const router = useRouter();
  const [user, setUser] = useState(null);
  const [selectedDate, setSelectedDate] = useState('2025-12-19');
  const [attendanceData, setAttendanceData] = useState([]);

  useEffect(() => {
    const currentUser = getCurrentUser();
    if (!currentUser || currentUser.role !== ROLES.MANAGER) {
      router.push('/dashboard');
      return;
    }
    setUser(currentUser);

    // Filter attendance by branch employees
    const branchEmployees = employees.filter(e => e.branchId === currentUser.branchId);
    const branchAttendance = attendance.filter(a => {
      const emp = branchEmployees.find(e => e.id === a.employeeId);
      return emp && a.date === selectedDate;
    });
    setAttendanceData(branchAttendance);
  }, [router, selectedDate]);

  const columns = [
    {
      header: 'Employee',
      render: (row) => employees.find(e => e.id === row.employeeId)?.name || 'Unknown'
    },
    {
      header: 'Role',
      render: (row) => {
        const emp = employees.find(e => e.id === row.employeeId);
        return emp ? emp.role.toUpperCase() : 'N/A';
      }
    },
    { header: 'Date', accessor: 'date' },
    { header: 'Check In', accessor: 'checkIn' },
    { header: 'Check Out', accessor: 'checkOut' },
    {
      header: 'Hours',
      render: (row) => {
        if (!row.checkIn || !row.checkOut) return 'N/A';
        const [inH, inM] = row.checkIn.split(':').map(Number);
        const [outH, outM] = row.checkOut.split(':').map(Number);
        const hours = (outH * 60 + outM - inH * 60 - inM) / 60;
        return hours.toFixed(1) + 'h';
      }
    },
    {
      header: 'Status',
      render: (row) => (
        <Badge variant={row.status === 'present' ? 'success' : 'danger'}>
          {row.status}
        </Badge>
      )
    },
  ];

  if (!user) return null;

  const branchEmployees = employees.filter(e => e.branchId === user.branchId);
  const presentCount = attendanceData.filter(a => a.status === 'present').length;
  const absentCount = branchEmployees.length - attendanceData.length;

  return (
    <div>
      <div className={styles.header}>
        <div>
          <h1>Branch Attendance</h1>
          <p className={styles.subtitle}>Track staff attendance</p>
        </div>
        <input
          type="date"
          value={selectedDate}
          onChange={(e) => setSelectedDate(e.target.value)}
          style={{ padding: '0.75rem', border: '1px solid var(--border)', borderRadius: '0.5rem' }}
        />
      </div>

      <div className={styles.statsGrid}>
        <div className={styles.statCard} style={{ borderLeftColor: '#10b981' }}>
          <div className={styles.statIcon}>✓</div>
          <div className={styles.statContent}>
            <div className={styles.statLabel}>Present</div>
            <div className={styles.statValue}>{presentCount}</div>
          </div>
        </div>
        <div className={styles.statCard} style={{ borderLeftColor: '#ef4444' }}>
          <div className={styles.statIcon}>✗</div>
          <div className={styles.statContent}>
            <div className={styles.statLabel}>Absent</div>
            <div className={styles.statValue}>{absentCount}</div>
          </div>
        </div>
        <div className={styles.statCard} style={{ borderLeftColor: '#2563eb' }}>
          <div className={styles.statIcon}>👥</div>
          <div className={styles.statContent}>
            <div className={styles.statLabel}>Total Staff</div>
            <div className={styles.statValue}>{branchEmployees.length}</div>
          </div>
        </div>
      </div>

      <Card>
        <Table columns={columns} data={attendanceData} />
      </Card>
    </div>
  );
}
