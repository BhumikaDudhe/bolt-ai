'use client';

import { Search, Bell, ChevronDown } from 'lucide-react';
import ThemeToggle from '@/components/ThemeToggle/ThemeToggle';
import styles from './Navbar.module.css';

export default function Navbar({ showSearch = true }) {
  return (
    <div className={styles.bar}>
      {showSearch && (
        <div className={styles.search}>
          <Search size={16} />
          <input placeholder="Search" aria-label="Search" />
        </div>
      )}
      <div className={styles.spacer} />
      <button className={styles.iconBtn} aria-label="Notifications">
        <Bell size={18} />
      </button>
      <ThemeToggle />
      <button className={styles.avatarBtn} aria-label="Account menu">
        <span className={styles.avatar}>B</span>
        <ChevronDown size={15} />
      </button>
    </div>
  );
}
