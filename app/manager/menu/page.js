'use client';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Card from '@/components/UI/Card';
import Button from '@/components/UI/Button';
import Modal from '@/components/UI/Modal';
import { getCurrentUser, ROLES } from '@/lib/auth';
import { menuItems as initialMenuItems } from '@/lib/data';
import styles from '../manager.module.css';

export default function ManagerMenuPage() {
  const router = useRouter();
  const [user, setUser] = useState(null);
  const [items, setItems] = useState(initialMenuItems);
  const [showModal, setShowModal] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    category: 'Main',
    price: '',
    available: true,
  });

  useEffect(() => {
    const currentUser = getCurrentUser();
    if (!currentUser || currentUser.role !== ROLES.MANAGER) {
      router.push('/dashboard');
      return;
    }
    setUser(currentUser);
  }, [router]);

  const handleAdd = () => {
    setEditingItem(null);
    setFormData({ name: '', category: 'Main', price: '', available: true });
    setShowModal(true);
  };

  const handleEdit = (item) => {
    setEditingItem(item);
    setFormData(item);
    setShowModal(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (editingItem) {
      setItems(items.map(i => 
        i.id === editingItem.id ? { ...i, ...formData, price: parseFloat(formData.price) } : i
      ));
    } else {
      setItems([...items, { 
        id: Date.now(), 
        ...formData, 
        price: parseFloat(formData.price) 
      }]);
    }
    setShowModal(false);
  };

  const categories = [...new Set(items.map(i => i.category))];

  if (!user) return null;

  return (
    <div>
      <div className={styles.header}>
        <div>
          <h1>Menu Management</h1>
          <p className={styles.subtitle}>Manage menu items for your branch</p>
        </div>
        <Button onClick={handleAdd}>+ Add Menu Item</Button>
      </div>

      {categories.map(category => (
        <Card key={category} title={category}>
          <div style={{ display: 'grid', gap: '1rem' }}>
            {items.filter(i => i.category === category).map(item => (
              <div 
                key={item.id} 
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  padding: '1rem',
                  background: 'var(--bg)',
                  borderRadius: '0.5rem',
                }}
              >
                <div style={{ flex: 1 }}>
                  <h3 style={{ marginBottom: '0.25rem' }}>{item.name}</h3>
                  <p style={{ color: 'var(--primary)', fontWeight: 600 }}>
                    ${item.price}
                  </p>
                </div>
                <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                  <span style={{ 
                    fontSize: '0.875rem', 
                    fontWeight: 500,
                    color: item.available ? 'var(--success)' : 'var(--danger)'
                  }}>
                    {item.available ? '✓ Available' : '✗ Unavailable'}
                  </span>
                  <Button variant="outline" size="sm" onClick={() => handleEdit(item)}>
                    Edit
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </Card>
      ))}

      {showModal && (
        <Modal
          title={editingItem ? 'Edit Menu Item' : 'Add Menu Item'}
          onClose={() => setShowModal(false)}
        >
          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div>
              <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 500 }}>
                Item Name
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
                Category
              </label>
              <select
                value={formData.category}
                onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                style={{ width: '100%', padding: '0.75rem', border: '1px solid var(--border)', borderRadius: '0.5rem' }}
              >
                <option value="Appetizer">Appetizer</option>
                <option value="Main">Main</option>
                <option value="Dessert">Dessert</option>
                <option value="Beverage">Beverage</option>
              </select>
            </div>
            <div>
              <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 500 }}>
                Price ($)
              </label>
              <input
                type="number"
                value={formData.price}
                onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                required
                step="0.01"
                min="0"
                style={{ width: '100%', padding: '0.75rem', border: '1px solid var(--border)', borderRadius: '0.5rem' }}
              />
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
              <input
                type="checkbox"
                checked={formData.available}
                onChange={(e) => setFormData({ ...formData, available: e.target.checked })}
                id="available"
              />
              <label htmlFor="available">Available for order</label>
            </div>
            <div style={{ display: 'flex', gap: '0.75rem', justifyContent: 'flex-end', marginTop: '1rem' }}>
              <Button type="button" variant="outline" onClick={() => setShowModal(false)}>
                Cancel
              </Button>
              <Button type="submit">
                {editingItem ? 'Update' : 'Add'} Item
              </Button>
            </div>
          </form>
        </Modal>
      )}
    </div>
  );
}
