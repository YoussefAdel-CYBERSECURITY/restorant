'use client';
import { useState } from 'react';
import { employees as initialEmployees, branches } from '@/lib/data';
import { ROLES } from '@/lib/auth';
import styles from './employees.module.css';

export default function EmployeesPage() {
  const [employees, setEmployees] = useState(initialEmployees);
  const [showModal, setShowModal] = useState(false);
  const [editingEmployee, setEditingEmployee] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    role: ROLES.WAITER,
    branchId: 1,
  });

  const handleAdd = () => {
    setEditingEmployee(null);
    setFormData({ name: '', email: '', phone: '', role: ROLES.WAITER, branchId: 1 });
    setShowModal(true);
  };

  const handleEdit = (employee) => {
    setEditingEmployee(employee);
    setFormData(employee);
    setShowModal(true);
  };

  const handleDelete = (id) => {
    if (confirm('Are you sure you want to delete this employee?')) {
      setEmployees(employees.filter(e => e.id !== id));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (editingEmployee) {
      setEmployees(employees.map(e => 
        e.id === editingEmployee.id ? { ...e, ...formData } : e
      ));
    } else {
      setEmployees([...employees, { id: Date.now(), ...formData }]);
    }
    setShowModal(false);
  };

  const getRoleIcon = (role) => {
    const icons = {
      chef: '👨‍🍳',
      waiter: '🍽️',
      delivery: '🚚',
      security: '🔒',
      manager: '👔'
    };
    return icons[role] || '👤';
  };

  const getRoleColor = (role) => {
    const colors = {
      chef: '#ef4444',
      waiter: '#3b82f6',
      delivery: '#10b981',
      security: '#f59e0b',
      manager: '#8b5cf6'
    };
    return colors[role] || '#6b7280';
  };

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <div>
          <h1>Employees Management</h1>
          <p className={styles.subtitle}>Manage all employees across branches</p>
        </div>
        <button onClick={handleAdd} className={styles.addBtn}>
          + Add Employee
        </button>
      </div>

      <div className={styles.employeesGrid}>
        {employees.map(employee => (
          <div key={employee.id} className={styles.employeeCard}>
            <div className={styles.employeeIcon} style={{ background: `linear-gradient(135deg, ${getRoleColor(employee.role)} 0%, ${getRoleColor(employee.role)}dd 100%)` }}>
              {getRoleIcon(employee.role)}
            </div>
            <h3>{employee.name}</h3>
            <div className={styles.roleBadge} style={{ background: getRoleColor(employee.role) }}>
              {employee.role.toUpperCase()}
            </div>
            <div className={styles.employeeInfo}>
              <div className={styles.infoItem}>
                <span className={styles.icon}>📧</span>
                <span>{employee.email}</span>
              </div>
              <div className={styles.infoItem}>
                <span className={styles.icon}>📞</span>
                <span>{employee.phone}</span>
              </div>
              <div className={styles.infoItem}>
                <span className={styles.icon}>🏢</span>
                <span>{branches.find(b => b.id === employee.branchId)?.name || 'N/A'}</span>
              </div>
            </div>
            <div className={styles.cardActions}>
              <button onClick={() => handleEdit(employee)} className={styles.editBtn}>
                Edit
              </button>
              <button onClick={() => handleDelete(employee.id)} className={styles.deleteBtn}>
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>

      {showModal && (
        <div className={styles.modalOverlay} onClick={() => setShowModal(false)}>
          <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
            <div className={styles.modalHeader}>
              <h2>{editingEmployee ? 'Edit Employee' : 'Add New Employee'}</h2>
              <button onClick={() => setShowModal(false)} className={styles.closeBtn}>×</button>
            </div>
            <form onSubmit={handleSubmit} className={styles.form}>
              <div className={styles.formGroup}>
                <label>Full Name</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  required
                  className={styles.input}
                  placeholder="Enter full name"
                />
              </div>
              <div className={styles.formGroup}>
                <label>Email</label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  required
                  className={styles.input}
                  placeholder="Enter email"
                />
              </div>
              <div className={styles.formGroup}>
                <label>Phone</label>
                <input
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  required
                  className={styles.input}
                  placeholder="Enter phone number"
                />
              </div>
              <div className={styles.formGroup}>
                <label>Role</label>
                <select
                  value={formData.role}
                  onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                  className={styles.select}
                >
                  <option value={ROLES.WAITER}>Waiter</option>
                  <option value={ROLES.CHEF}>Chef</option>
                  <option value={ROLES.DELIVERY}>Delivery</option>
                  <option value={ROLES.SECURITY}>Security</option>
                  <option value={ROLES.MANAGER}>Manager</option>
                </select>
              </div>
              <div className={styles.formGroup}>
                <label>Branch</label>
                <select
                  value={formData.branchId}
                  onChange={(e) => setFormData({ ...formData, branchId: Number(e.target.value) })}
                  className={styles.select}
                >
                  {branches.map(branch => (
                    <option key={branch.id} value={branch.id}>{branch.name}</option>
                  ))}
                </select>
              </div>
              <div className={styles.modalActions}>
                <button type="button" onClick={() => setShowModal(false)} className={styles.cancelBtn}>
                  Cancel
                </button>
                <button type="submit" className={styles.submitBtn}>
                  {editingEmployee ? 'Update' : 'Add'} Employee
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
