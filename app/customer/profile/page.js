'use client';
import { useState, useEffect } from 'react';
import Button from '@/components/UI/Button';
import { getCurrentUser } from '@/lib/auth';
import styles from './profile.module.css';

export default function CustomerProfile() {
  const [user, setUser] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    dateOfBirth: '',
    address: '',
    favoriteGenre: 'Action',
  });
  const [passwordData, setPasswordData] = useState({
    current: '',
    new: '',
    confirm: '',
  });

  useEffect(() => {
    const currentUser = getCurrentUser();
    setUser(currentUser);
    setFormData({
      name: currentUser?.name || '',
      email: currentUser?.email || '',
      phone: currentUser?.phone || '',
      dateOfBirth: currentUser?.dateOfBirth || '',
      address: currentUser?.address || '',
      favoriteGenre: currentUser?.favoriteGenre || 'Action',
    });
  }, []);

  const handleSave = () => {
    const updatedUser = { ...user, ...formData };
    localStorage.setItem('currentUser', JSON.stringify(updatedUser));
    setUser(updatedUser);
    alert('Profile updated successfully!');
  };

  const handlePasswordChange = () => {
    if (passwordData.new !== passwordData.confirm) {
      alert('New passwords do not match!');
      return;
    }
    alert('Password changed successfully!');
    setPasswordData({ current: '', new: '', confirm: '' });
  };

  if (!user) return null;

  return (
    <div className={styles.container}>
      <h1 className={styles.title}>My Profile</h1>

      <div className={styles.grid}>
        {/* Left Side - Profile Picture & Stats */}
        <div className={styles.leftColumn}>
          <div className={styles.profileCard}>
            <h3 className={styles.cardTitle}>Profile Picture</h3>
            <div className={styles.avatarSection}>
              <div className={styles.avatar}>👤</div>
              <button className={styles.changePhotoBtn}>Change Photo</button>
              <button className={styles.removePhotoBtn}>Remove Photo</button>
            </div>
          </div>

          <div className={styles.membershipCard}>
            <h3 className={styles.membershipTitle}>Membership Status</h3>
            <div className={styles.membershipBadge}>VIP Member</div>
            <p className={styles.membershipDate}>Member since January 2020</p>
            
            <div className={styles.rewardPoints}>
              <div className={styles.pointsHeader}>
                <span>Reward Points</span>
                <span className={styles.pointsValue}>2,450</span>
              </div>
              <div className={styles.progressBar}>
                <div className={styles.progressFill} style={{ width: '65%' }}></div>
              </div>
              <p className={styles.pointsInfo}>550 points to next reward</p>
            </div>
          </div>
        </div>

        {/* Right Side - Personal Info & Password */}
        <div className={styles.rightColumn}>
          <div className={styles.infoCard}>
            <h3 className={styles.cardTitle}>Personal Information</h3>
            
            <div className={styles.form}>
              <div className={styles.formGroup}>
                <label>Full Name</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className={styles.input}
                />
              </div>

              <div className={styles.formRow}>
                <div className={styles.formGroup}>
                  <label>Email Address</label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className={styles.input}
                  />
                </div>
                <div className={styles.formGroup}>
                  <label>Phone Number</label>
                  <input
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className={styles.input}
                  />
                </div>
              </div>

              <div className={styles.formRow}>
                <div className={styles.formGroup}>
                  <label>Date of Birth</label>
                  <input
                    type="date"
                    value={formData.dateOfBirth}
                    onChange={(e) => setFormData({ ...formData, dateOfBirth: e.target.value })}
                    className={styles.input}
                  />
                </div>
                <div className={styles.formGroup}>
                  <label>Favorite Dish</label>
                  <select
                    value={formData.favoriteGenre}
                    onChange={(e) => setFormData({ ...formData, favoriteGenre: e.target.value })}
                    className={styles.select}
                  >
                    <option value="Pizza">🍕 Pizza</option>
                    <option value="Burger">🍔 Burger</option>
                    <option value="Pasta">🍝 Pasta</option>
                    <option value="Steak">🥩 Steak</option>
                    <option value="Sushi">🍣 Sushi</option>
                    <option value="Salad">🥗 Salad</option>
                  </select>
                </div>
              </div>

              <div className={styles.formGroup}>
                <label>Address</label>
                <input
                  type="text"
                  value={formData.address}
                  onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                  className={styles.input}
                  placeholder="123 Cinema Street, Hollywood, CA 90028/d"
                />
              </div>
            </div>
          </div>

          <div className={styles.passwordCard}>
            <h3 className={styles.cardTitle}>Change Password</h3>
            
            <div className={styles.form}>
              <div className={styles.formGroup}>
                <label>Current Password</label>
                <input
                  type="password"
                  value={passwordData.current}
                  onChange={(e) => setPasswordData({ ...passwordData, current: e.target.value })}
                  className={styles.input}
                  placeholder="Enter current password"
                />
              </div>

              <div className={styles.formRow}>
                <div className={styles.formGroup}>
                  <label>New Password</label>
                  <input
                    type="password"
                    value={passwordData.new}
                    onChange={(e) => setPasswordData({ ...passwordData, new: e.target.value })}
                    className={styles.input}
                    placeholder="Enter new password"
                  />
                </div>
                <div className={styles.formGroup}>
                  <label>Confirm New Password</label>
                  <input
                    type="password"
                    value={passwordData.confirm}
                    onChange={(e) => setPasswordData({ ...passwordData, confirm: e.target.value })}
                    className={styles.input}
                    placeholder="Confirm new password"
                  />
                </div>
              </div>

              <div className={styles.actions}>
                <button className={styles.saveBtn} onClick={handleSave}>
                  Save Changes
                </button>
                <button className={styles.cancelBtn} onClick={() => {}}>
                  Cancel
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
