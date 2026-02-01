'use client';
import { useState } from 'react';
import styles from './settings.module.css';

export default function SettingsPage() {
  const [settings, setSettings] = useState({
    companyName: 'Restaurant Management System',
    email: 'admin@restaurant.com',
    phone: '555-0100',
    address: '123 Main Street, City, State',
    currency: 'USD',
    timezone: 'America/New_York',
    taxRate: '8.5',
    orderPrefix: 'ORD',
    enableNotifications: true,
    enableEmailAlerts: true,
    autoApproveOrders: false,
    maintenanceMode: false,
  });

  const handleSave = (e) => {
    e.preventDefault();
    alert('Settings saved successfully!');
  };

  const handleReset = () => {
    if (confirm('Are you sure you want to reset all settings to default?')) {
      alert('Settings reset to default!');
    }
  };

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <div>
          <h1>System Settings</h1>
          <p className={styles.subtitle}>Configure system preferences and options</p>
        </div>
      </div>

      <form onSubmit={handleSave}>
        <div className={styles.settingsGrid}>
          {/* General Settings */}
          <div className={styles.settingsCard}>
            <div className={styles.cardHeader}>
              <div className={styles.cardIcon} style={{ background: '#dbeafe', color: '#3b82f6' }}>🏢</div>
              <h3>General Settings</h3>
            </div>
            <div className={styles.formGrid}>
              <div className={styles.formGroup}>
                <label>Company Name</label>
                <input
                  type="text"
                  value={settings.companyName}
                  onChange={(e) => setSettings({ ...settings, companyName: e.target.value })}
                  className={styles.input}
                  placeholder="Enter company name"
                />
              </div>
              <div className={styles.formGroup}>
                <label>Email</label>
                <input
                  type="email"
                  value={settings.email}
                  onChange={(e) => setSettings({ ...settings, email: e.target.value })}
                  className={styles.input}
                  placeholder="Enter email"
                />
              </div>
              <div className={styles.formGroup}>
                <label>Phone</label>
                <input
                  type="tel"
                  value={settings.phone}
                  onChange={(e) => setSettings({ ...settings, phone: e.target.value })}
                  className={styles.input}
                  placeholder="Enter phone number"
                />
              </div>
              <div className={styles.formGroup} style={{ gridColumn: 'span 2' }}>
                <label>Address</label>
                <input
                  type="text"
                  value={settings.address}
                  onChange={(e) => setSettings({ ...settings, address: e.target.value })}
                  className={styles.input}
                  placeholder="Enter address"
                />
              </div>
            </div>
          </div>

          {/* Regional Settings */}
          <div className={styles.settingsCard}>
            <div className={styles.cardHeader}>
              <div className={styles.cardIcon} style={{ background: '#fef3c7', color: '#f59e0b' }}>🌍</div>
              <h3>Regional Settings</h3>
            </div>
            <div className={styles.formGrid}>
              <div className={styles.formGroup}>
                <label>Currency</label>
                <select
                  value={settings.currency}
                  onChange={(e) => setSettings({ ...settings, currency: e.target.value })}
                  className={styles.select}
                >
                  <option value="USD">USD - US Dollar</option>
                  <option value="EUR">EUR - Euro</option>
                  <option value="GBP">GBP - British Pound</option>
                  <option value="JPY">JPY - Japanese Yen</option>
                </select>
              </div>
              <div className={styles.formGroup}>
                <label>Timezone</label>
                <select
                  value={settings.timezone}
                  onChange={(e) => setSettings({ ...settings, timezone: e.target.value })}
                  className={styles.select}
                >
                  <option value="America/New_York">Eastern Time (ET)</option>
                  <option value="America/Chicago">Central Time (CT)</option>
                  <option value="America/Denver">Mountain Time (MT)</option>
                  <option value="America/Los_Angeles">Pacific Time (PT)</option>
                </select>
              </div>
              <div className={styles.formGroup}>
                <label>Tax Rate (%)</label>
                <input
                  type="number"
                  value={settings.taxRate}
                  onChange={(e) => setSettings({ ...settings, taxRate: e.target.value })}
                  className={styles.input}
                  step="0.1"
                  placeholder="Enter tax rate"
                />
              </div>
            </div>
          </div>

          {/* Order Settings */}
          <div className={styles.settingsCard}>
            <div className={styles.cardHeader}>
              <div className={styles.cardIcon} style={{ background: '#d1fae5', color: '#10b981' }}>📦</div>
              <h3>Order Settings</h3>
            </div>
            <div className={styles.formGrid}>
              <div className={styles.formGroup}>
                <label>Order ID Prefix</label>
                <input
                  type="text"
                  value={settings.orderPrefix}
                  onChange={(e) => setSettings({ ...settings, orderPrefix: e.target.value })}
                  className={styles.input}
                  placeholder="e.g., ORD"
                />
              </div>
              <div className={styles.formGroup}>
                <div className={styles.checkboxWrapper}>
                  <input
                    type="checkbox"
                    checked={settings.autoApproveOrders}
                    onChange={(e) => setSettings({ ...settings, autoApproveOrders: e.target.checked })}
                    id="autoApprove"
                    className={styles.checkbox}
                  />
                  <label htmlFor="autoApprove" className={styles.checkboxLabel}>
                    Auto-approve orders
                  </label>
                </div>
              </div>
            </div>
          </div>

          {/* Notification Settings */}
          <div className={styles.settingsCard}>
            <div className={styles.cardHeader}>
              <div className={styles.cardIcon} style={{ background: '#ede9fe', color: '#8b5cf6' }}>🔔</div>
              <h3>Notifications</h3>
            </div>
            <div className={styles.formGrid}>
              <div className={styles.formGroup}>
                <div className={styles.checkboxWrapper}>
                  <input
                    type="checkbox"
                    checked={settings.enableNotifications}
                    onChange={(e) => setSettings({ ...settings, enableNotifications: e.target.checked })}
                    id="notifications"
                    className={styles.checkbox}
                  />
                  <label htmlFor="notifications" className={styles.checkboxLabel}>
                    Enable push notifications
                  </label>
                </div>
              </div>
              <div className={styles.formGroup}>
                <div className={styles.checkboxWrapper}>
                  <input
                    type="checkbox"
                    checked={settings.enableEmailAlerts}
                    onChange={(e) => setSettings({ ...settings, enableEmailAlerts: e.target.checked })}
                    id="emailAlerts"
                    className={styles.checkbox}
                  />
                  <label htmlFor="emailAlerts" className={styles.checkboxLabel}>
                    Enable email alerts
                  </label>
                </div>
              </div>
            </div>
          </div>

          {/* System Settings */}
          <div className={styles.settingsCard}>
            <div className={styles.cardHeader}>
              <div className={styles.cardIcon} style={{ background: '#fee2e2', color: '#ef4444' }}>⚙️</div>
              <h3>System</h3>
            </div>
            <div className={styles.formGrid}>
              <div className={styles.formGroup}>
                <div className={styles.checkboxWrapper}>
                  <input
                    type="checkbox"
                    checked={settings.maintenanceMode}
                    onChange={(e) => setSettings({ ...settings, maintenanceMode: e.target.checked })}
                    id="maintenance"
                    className={styles.checkbox}
                  />
                  <label htmlFor="maintenance" className={styles.checkboxLabel}>
                    Maintenance mode
                  </label>
                </div>
                <p className={styles.helpText}>Enable this to put the system in maintenance mode</p>
              </div>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className={styles.actionBar}>
          <button type="button" onClick={handleReset} className={styles.resetBtn}>
            Reset to Default
          </button>
          <button type="submit" className={styles.saveBtn}>
            💾 Save Settings
          </button>
        </div>
      </form>
    </div>
  );
}
