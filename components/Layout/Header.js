'use client';
import { useState } from 'react';
import styles from './Header.module.css';

export default function Header({ title, branchId, onBranchChange, branches }) {
  return (
    <header className={styles.header}>
      <h1 className={styles.title}>{title}</h1>
      
      {branches && (
        <div className={styles.actions}>
          <select 
            className={styles.branchSelect}
            value={branchId}
            onChange={(e) => onBranchChange?.(Number(e.target.value))}
          >
            {branches.map(branch => (
              <option key={branch.id} value={branch.id}>
                {branch.name}
              </option>
            ))}
          </select>
        </div>
      )}
    </header>
  );
}
