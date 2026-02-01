'use client';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Card from '@/components/UI/Card';
import Table from '@/components/UI/Table';
import Badge from '@/components/UI/Badge';
import { getCurrentUser, ROLES } from '@/lib/auth';
import { attendance } from '@/lib/data';
import styles from '../employee.module.css';

export default function EmployeeAttendancePage() {
  const router = useRouter();
  const [user, setUser] = useState(null);
  const [isCheckedIn, setIsCheckedIn] = useState(false);
  const [checkInTime, setCheckInTime] = useState(null);

  useEffect(() => {
    const currentUser = getCurrentUser();
    const employeeRoles = [ROLES.CHEF, ROLES.WAITER, ROLES.DELIVERY, ROLES.SECURITY];
    
    if (!currentUser || !employeeRoles.includes(currentUser.role)) {
      router.push('/dashboard');
      return;
    }
    
    setUser(currentUser);

    // Check if already checked in today
    const today = new Date().toISOString().split('T')[0];
    const todayAttendance = attendance.find(a => 
      a.employeeId === currentUser.id && a.date === today
    );
    
    if (todayAttendance && todayAttendance.checkIn && !todayAttendance.checkOut) {
      setIsCheckedIn(true);
      setCheckInTime(todayAttendance.checkIn);
    }
  }, [router]);

  const handleCheckIn = () => {
    const now = new Date();
    const time = now.toTimeString().slice(0, 5);
    setIsCheckedIn(true);
    setCheckInTime(time);
    alert(`Checked in at ${time}`);
  };

  const handleCheckOut = () => {
    const now = new Date();
    const time = now.toTimeString().slice(0, 5);
    setIsCheckedIn(false);
    setCheckInTime(null);
    alert(`Checked out at ${time}`);
  };

  const columns = [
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

  const myAttendance = attendance.filter(a => a.employeeId === user.id);

  return (
    <div>
      <div className={styles.header}>
        <h1>My Attendance</h1>
        <p className={styles.subtitle}>Track your attendance and working hours</p>
      </div>

      <div className={styles.grid}>
        <Card title="Today's Attendance">
          <div className={styles.attendanceCard}>
            <div className={styles.attendanceStatus}>
              {isCheckedIn ? '✓' : '⏰'}
            </div>
            <div className={styles.attendanceText}>
              {isCheckedIn ? 'Checked In' : 'Not Checked In'}
            </div>
            {isCheckedIn && (
              <div className={styles.attendanceTime}>
                Check-in time: {checkInTime}
              </div>
            )}
            {isCheckedIn ? (
              <button onClick={handleCheckOut} className={styles.checkOutBtn}>
                Check Out
              </button>
            ) : (
              <button onClick={handleCheckIn} className={styles.checkInBtn}>
                Check In
              </button>
            )}
          </div>
        </Card>

        <Card title="This Month">
          <div style={{ padding: '2rem', textAlign: 'center' }}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
              <div style={{ padding: '1rem', background: 'var(--bg)', borderRadius: '0.5rem' }}>
                <div style={{ fontSize: '2rem', fontWeight: 'bold', color: 'var(--primary)' }}>
                  {myAttendance.length}
                </div>
                <div style={{ fontSize: '0.875rem', color: 'var(--text-light)', marginTop: '0.25rem' }}>
                  Days Present
                </div>
              </div>
              <div style={{ padding: '1rem', background: 'var(--bg)', borderRadius: '0.5rem' }}>
                <div style={{ fontSize: '2rem', fontWeight: 'bold', color: 'var(--success)' }}>
                  95%
                </div>
                <div style={{ fontSize: '0.875rem', color: 'var(--text-light)', marginTop: '0.25rem' }}>
                  Attendance Rate
                </div>
              </div>
            </div>
          </div>
        </Card>
      </div>

      <Card title="Attendance History">
        <Table columns={columns} data={myAttendance} />
      </Card>
    </div>
  );
}
