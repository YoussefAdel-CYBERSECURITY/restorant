'use client';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Card from '@/components/UI/Card';
import Button from '@/components/UI/Button';
import Table from '@/components/UI/Table';
import Modal from '@/components/UI/Modal';
import Badge from '@/components/UI/Badge';
import { getCurrentUser, ROLES } from '@/lib/auth';
import { employees as initialEmployees } from '@/lib/data';
import styles from '../manager.module.css';

export default function ManagerEmployeesPage() {
  const router = useRouter();
  const [user, setUser] = useState(null);
  const [employees, setEmployees] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [editingEmployee, setEditingEmployee] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    role: ROLES.WAITER,
  });

  useEffect(() => {
    const currentUser = getCurrentUser();
    if (!currentUser || currentUser.role !== ROLES.MANAGER) {
      router.push('/dashboard');
      return;
    }
    setUser(currentUser);
    
    // Filter employees by branch
    const branchEmployees = initialEmployees.filter(e => e.branchId === currentUser.branchId);
    setEmployees(branchEmployees);
  }, [router]);

  const handleAdd = () => {
    setEditingEmployee(null);
    setFormData({ name: '', email: '', phone: '', role: ROLES.WAITER });
    setShowModal(true);
  };

  const handleEdit = (employee) => {
    setEditingEmployee(employee);
    setFormData(employee);
    setShowModal(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (editingEmployee) {
      setEmployees(employees.map(e => 
        e.id === editingEmployee.id ? { ...e, ...formData } : e
      ));
    } else {
      setEmployees([...employees, { 
        id: Date.now(), 
        ...formData, 
        branchId: user.branchId 
      }]);
    }
    setShowModal(false);
  };

  const columns = [
    { header: 'Name', accessor: 'name' },
    { header: 'Email', accessor: 'email' },
    { header: 'Phone', accessor: 'phone' },
    { 
      header: 'Role', 
      render: (row) => <Badge variant="info">{row.role.toUpperCase()}</Badge>
    },
    {
      header: 'Actions',
      render: (row) => (
        <Button size="sm" variant="outline" onClick={() => handleEdit(row)}>
          Edit
        </Button>
      ),
    },
  ];

  if (!user) return null;

  return (
    <div>
      <div className={styles.header}>
        <div>
          <h1>Branch Staff</h1>
          <p className={styles.subtitle}>Manage employees in your branch</p>
        </div>
        <Button onClick={handleAdd}>+ Add Employee</Button>
      </div>

      <Card>
        <Table columns={columns} data={employees} />
      </Card>

      {showModal && (
        <Modal
          title={editingEmployee ? 'Edit Employee' : 'Add New Employee'}
          onClose={() => setShowModal(false)}
        >
          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div>
              <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 500 }}>
                Full Name
              </label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                required
                style={{ width: '100%', padding: '0.75rem', border: '1px solid var(--border)', borderRadius: '0.5rem' }}
              />
            </div>
            <div>
              <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 500 }}>
                Email
              </label>
              <input
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                required
                style={{ width: '100%', padding: '0.75rem', border: '1px solid var(--border)', borderRadius: '0.5rem' }}
              />
            </div>
            <div>
              <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 500 }}>
                Phone
              </label>
              <input
                type="tel"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                required
                style={{ width: '100%', padding: '0.75rem', border: '1px solid var(--border)', borderRadius: '0.5rem' }}
              />
            </div>
            <div>
              <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 500 }}>
                Role
              </label>
              <select
                value={formData.role}
                onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                style={{ width: '100%', padding: '0.75rem', border: '1px solid var(--border)', borderRadius: '0.5rem' }}
              >
                <option value={ROLES.WAITER}>Waiter</option>
                <option value={ROLES.CHEF}>Chef</option>
                <option value={ROLES.DELIVERY}>Delivery</option>
                <option value={ROLES.SECURITY}>Security</option>
              </select>
            </div>
            <div style={{ display: 'flex', gap: '0.75rem', justifyContent: 'flex-end', marginTop: '1rem' }}>
              <Button type="button" variant="outline" onClick={() => setShowModal(false)}>
                Cancel
              </Button>
              <Button type="submit">
                {editingEmployee ? 'Update' : 'Add'} Employee
              </Button>
            </div>
          </form>
        </Modal>
      )}
    </div>
  );
}
