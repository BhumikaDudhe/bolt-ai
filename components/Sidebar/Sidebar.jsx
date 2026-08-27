'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  LayoutGrid,
  GraduationCap,
  ClipboardList,
  Map,
  BarChart2,
  History,
  User,
  Settings,
  Code2,
} from 'lucide-react';
import styles from './Sidebar.module.css';

const NAV_ITEMS = [
  { href: '/dashboard', label: 'Dashboard', icon: LayoutGrid },
  { href: '/learn', label: 'Learn', icon: GraduationCap },
  { href: '/problems', label: 'Problems', icon: ClipboardList },
  { href: '/roadmap', label: 'Roadmap', icon: Map },
  { href: '/progress', label: 'Progress', icon: BarChart2 },
  { href: '/history', label: 'History', icon: History },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className={styles.sidebar}>
      <Link href="/dashboard" className={styles.brand}>
        <span className={styles.logoDot}>
          <Code2 size={16} strokeWidth={2.4} />
        </span>
        <span className={styles.brandName}>BOLT</span>
      </Link>

      <div className={styles.tagline}>
        <span className={styles.taglineIcon}>
          <Code2 size={16} />
        </span>
        <span>
          AI Code
          <br />
          Learning Mentor
        </span>
      </div>

      <nav className={styles.nav}>
        {NAV_ITEMS.map(({ href, label, icon: Icon }) => {
          const active = pathname === href;
          return (
            <Link key={href} href={href} className={`${styles.navItem} ${active ? styles.active : ''}`}>
              <Icon size={19} strokeWidth={2} />
              <span>{label}</span>
            </Link>
          );
        })}
      </nav>

      <div className={styles.footerNav}>
        <Link href="/profile" className={styles.navItem}>
          <User size={19} strokeWidth={2} />
          <span>Profile</span>
        </Link>
        <Link href="/settings" className={styles.navItem}>
          <Settings size={19} strokeWidth={2} />
          <span>Settings</span>
        </Link>
      </div>
    </aside>
  );
}
