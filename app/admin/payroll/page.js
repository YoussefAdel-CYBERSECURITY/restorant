'use client';
import { useState } from 'react';
import { employees } from '@/lib/data';
import styles from './payroll.module.css';

export default function PayrollPage() {
  const [showBonusModal, setShowBonusModal] = useState(false);
  const [selectedEmployee, setSelectedEmployee] = useState(null);
  const [bonusData, setBonusData] = useState({ amount: '', reason: '', type: 'bonus' });

  const payrollData = employees.map(emp => ({
    ...emp,
    baseSalary: 3000,
    bonus: 0,
    deduction: 0,
    total: 3000,
    status: 'pending',
  }));

  const handleAddBonus = (employee) => {
    setSelectedEmployee(employee);
    setBonusData({ amount: '', reason: '', type: 'bonus' });
    setShowBonusModal(true);
  };

  const handleAddDeduction = (employee) => {
    setSelectedEmployee(employee);
    setBonusData({ amount: '', reason: '', type: 'deduction' });
    setShowBonusModal(true);
  };

  const handleSubmitBonus = (e) => {
    e.preventDefault();
    alert(`${bonusData.type === 'bonus' ? 'Bonus' : 'Deduction'} added successfully!`);
    setShowBonusModal(false);
  };

  const handleApprovePayroll = () => {
    if (confirm('Approve payroll for all employees?')) {
      alert('Payroll approved successfully!');
    }
  };

  const totalPayroll = payrollData.reduce((sum, p) => sum + p.total, 0);

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <div>
          <h1>Payroll Management</h1>
          <p className={styles.subtitle}>Manage employee salaries and payments</p>
        </div>
        <button onClick={handleApprovePayroll} className={styles.approveBtn}>
          ✓ Approve Payroll
        </button>
      </div>

      {/* Stats Cards */}
      <div className={styles.statsRow}>
        <div className={styles.statCard} style={{ borderLeft: '4px solid #10b981' }}>
          <div className={styles.statIcon} style={{ background: '#d1fae5', color: '#10b981' }}>💰</div>
          <div className={styles.statContent}>
            <div className={styles.statValue}>${totalPayroll.toLocaleString()}</div>
            <div className={styles.statLabel}>Total Payroll</div>
          </div>
        </div>
        <div className={styles.statCard} style={{ borderLeft: '4px solid #3b82f6' }}>
          <div className={styles.statIcon} style={{ background: '#dbeafe', color: '#3b82f6' }}>👥</div>
          <div className={styles.statContent}>
            <div className={styles.statValue}>{payrollData.length}</div>
            <div className={styles.statLabel}>Employees</div>
          </div>
        </div>
        <div className={styles.statCard} style={{ borderLeft: '4px solid #f59e0b' }}>
          <div className={styles.statIcon} style={{ background: '#fef3c7', color: '#f59e0b' }}>⏳</div>
          <div className={styles.statContent}>
            <div className={styles.statValue}>{payrollData.filter(p => p.status === 'pending').length}</div>
            <div className={styles.statLabel}>Pending</div>
          </div>
        </div>
        <div className={styles.statCard} style={{ borderLeft: '4px solid #8b5cf6' }}>
          <div className={styles.statIcon} style={{ background: '#ede9fe', color: '#8b5cf6' }}>📊</div>
          <div className={styles.statContent}>
            <div className={styles.statValue}>${(totalPayroll / payrollData.length).toFixed(0)}</div>
            <div className={styles.statLabel}>Avg Salary</div>
          </div>
        </div>
      </div>

      {/* Payroll Grid */}
      <div className={styles.payrollGrid}>
        {payrollData.map(employee => (
          <div key={employee.id} className={styles.payrollCard}>
            <div className={styles.employeeHeader}>
              <div className={styles.employeeAvatar}>
                {employee.name.charAt(0)}
              </div>
              <div className={styles.employeeInfo}>
                <h3>{employee.name}</h3>
                <p className={styles.role}>{employee.role.toUpperCase()}</p>
              </div>
              <div className={`${styles.statusBadge} ${employee.status === 'approved' ? styles.approved : styles.pending}`}>
                {employee.status === 'approved' ? '✓ Approved' : '⏳ Pending'}
              </div>
            </div>

            <div className={styles.salaryBreakdown}>
              <div className={styles.salaryRow}>
                <span>Base Salary</span>
                <span className={styles.amount}>${employee.baseSalary.toLocaleString()}</span>
              </div>
              <div className={styles.salaryRow}>
                <span>Bonus</span>
                <span className={styles.amount} style={{ color: '#10b981' }}>+${employee.bonus}</span>
              </div>
              <div className={styles.salaryRow}>
                <span>Deduction</span>
                <span className={styles.amount} style={{ color: '#ef4444' }}>-${employee.deduction}</span>
              </div>
              <div className={styles.divider}></div>
              <div className={styles.salaryRow}>
                <span className={styles.totalLabel}>Total</span>
                <span className={styles.totalAmount}>${employee.total.toLocaleString()}</span>
              </div>
            </div>

            <div className={styles.cardActions}>
              <button onClick={() => handleAddBonus(employee)} className={styles.bonusBtn}>
                + Bonus
              </button>
              <button onClick={() => handleAddDeduction(employee)} className={styles.deductionBtn}>
                - Deduction
              </button>
            </div>
          </div>
        ))}
      </div>

      {showBonusModal && (
        <div className={styles.modalOverlay} onClick={() => setShowBonusModal(false)}>
          <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
            <div className={styles.modalHeader}>
              <h2>{bonusData.type === 'bonus' ? 'Add Bonus' : 'Add Deduction'}</h2>
              <button onClick={() => setShowBonusModal(false)} className={styles.closeBtn}>×</button>
            </div>
            <form onSubmit={handleSubmitBonus} className={styles.form}>
              <div className={styles.formGroup}>
                <label>Employee</label>
                <input
                  type="text"
                  value={selectedEmployee?.name}
                  disabled
                  className={styles.input}
                />
              </div>
              <div className={styles.formGroup}>
                <label>Amount ($)</label>
                <input
                  type="number"
                  value={bonusData.amount}
                  onChange={(e) => setBonusData({ ...bonusData, amount: e.target.value })}
                  required
                  className={styles.input}
                  min="0"
                  step="0.01"
                  placeholder="Enter amount"
                />
              </div>
              <div className={styles.formGroup}>
                <label>Reason</label>
                <textarea
                  value={bonusData.reason}
                  onChange={(e) => setBonusData({ ...bonusData, reason: e.target.value })}
                  required
                  className={styles.textarea}
                  placeholder="Enter reason..."
                  rows="4"
                />
              </div>
              <div className={styles.modalActions}>
                <button type="button" onClick={() => setShowBonusModal(false)} className={styles.cancelBtn}>
                  Cancel
                </button>
                <button type="submit" className={bonusData.type === 'bonus' ? styles.submitBonusBtn : styles.submitDeductionBtn}>
                  Add {bonusData.type === 'bonus' ? 'Bonus' : 'Deduction'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
