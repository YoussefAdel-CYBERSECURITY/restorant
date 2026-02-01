'use client';
import { useState } from 'react';
import { branches as initialBranches } from '@/lib/data';
import styles from './branches.module.css';

export default function BranchesPage() {
  const [branches, setBranches] = useState(initialBranches);
  const [showModal, setShowModal] = useState(false);
  const [editingBranch, setEditingBranch] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    address: '',
    phone: '',
  });

  const handleAdd = () => {
    setEditingBranch(null);
    setFormData({ name: '', address: '', phone: '' });
    setShowModal(true);
  };

  const handleEdit = (branch) => {
    setEditingBranch(branch);
    setFormData(branch);
    setShowModal(true);
  };

  const handleDelete = (id) => {
    if (confirm('Are you sure you want to delete this branch?')) {
      setBranches(branches.filter(b => b.id !== id));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (editingBranch) {
      setBranches(branches.map(b => 
        b.id === editingBranch.id ? { ...b, ...formData } : b
      ));
    } else {
      setBranches([...branches, { id: Date.now(), ...formData }]);
    }
    setShowModal(false);
  };

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <div>
          <h1>Branches Management</h1>
          <p className={styles.subtitle}>Manage all restaurant branches</p>
        </div>
        <button onClick={handleAdd} className={styles.addBtn}>
          + Add Branch
        </button>
      </div>

      <div className={styles.branchesGrid}>
        {branches.map(branch => (
          <div key={branch.id} className={styles.branchCard}>
            <div className={styles.branchIcon}>🏢</div>
            <h3>{branch.name}</h3>
            <div className={styles.branchInfo}>
              <div className={styles.infoItem}>
                <span className={styles.icon}>📍</span>
                <span>{branch.address}</span>
              </div>
              <div className={styles.infoItem}>
                <span className={styles.icon}>📞</span>
                <span>{branch.phone}</span>
              </div>
            </div>
            <div className={styles.cardActions}>
              <button onClick={() => handleEdit(branch)} className={styles.editBtn}>
                Edit
              </button>
              <button onClick={() => handleDelete(branch.id)} className={styles.deleteBtn}>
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
              <h2>{editingBranch ? 'Edit Branch' : 'Add New Branch'}</h2>
              <button onClick={() => setShowModal(false)} className={styles.closeBtn}>×</button>
            </div>
            <form onSubmit={handleSubmit} className={styles.form}>
              <div className={styles.formGroup}>
                <label>Branch Name</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  required
                  className={styles.input}
                  placeholder="Enter branch name"
                />
              </div>
              <div className={styles.formGroup}>
                <label>Address</label>
                <input
                  type="text"
                  value={formData.address}
                  onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                  required
                  className={styles.input}
                  placeholder="Enter address"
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
              <div className={styles.modalActions}>
                <button type="button" onClick={() => setShowModal(false)} className={styles.cancelBtn}>
                  Cancel
                </button>
                <button type="submit" className={styles.submitBtn}>
                  {editingBranch ? 'Update' : 'Add'} Branch
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
