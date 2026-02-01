'use client';
import { useState } from 'react';
import Card from '@/components/UI/Card';
import Table from '@/components/UI/Table';
import Button from '@/components/UI/Button';
import { employees, attendance } from '@/lib/data';
import styles from './page.module.css';

export default function HRPage() {
  const [activeTab, setActiveTab] = useState('employees');

  const employeeColumns = [
    { header: 'Name', accessor: 'name' },
    { header: 'Role', accessor: 'role', render: (row) => row.role.toUpperCase() },
    { header: 'Email', accessor: 'email' },
    { header: 'Phone', accessor: 'phone' },
  ];

  const attendanceColumns = [
    { 
      header: 'Employee', 
      render: (row) => employees.find(e => e.id === row.employeeId)?.name 
    },
    { header: 'Date', accessor: 'date' },
    { header: 'Check In', accessor: 'checkIn' },
    { header: 'Check Out', accessor: 'checkOut' },
    { header: 'Status', accessor: 'status' },
  ];

  return (
    <div>
      <div className={styles.header}>
        <h1>HR Management</h1>
        <Button>+ Add Employee</Button>
      </div>

      <div className={styles.tabs}>
        <button
          className={`${styles.tab} ${activeTab === 'employees' ? styles.active : ''}`}
          onClick={() => setActiveTab('employees')}
        >
          Employees
        </button>
        <button
          className={`${styles.tab} ${activeTab === 'attendance' ? styles.active : ''}`}
          onClick={() => setActiveTab('attendance')}
        >
          Attendance
        </button>
        <button
          className={`${styles.tab} ${activeTab === 'payroll' ? styles.active : ''}`}
          onClick={() => setActiveTab('payroll')}
        >
          Payroll
        </button>
      </div>

      <Card>
        {activeTab === 'employees' && (
          <Table columns={employeeColumns} data={employees} />
        )}
        {activeTab === 'attendance' && (
          <Table columns={attendanceColumns} data={attendance} />
        )}
        {activeTab === 'payroll' && (
          <div className={styles.placeholder}>
            <p>Payroll management coming soon...</p>
          </div>
        )}
      </Card>
    </div>
  );
}
