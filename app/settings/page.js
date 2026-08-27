'use client';

import AppShell from '@/components/AppShell';
import Navbar from '@/components/Navbar/Navbar';
import { useTheme } from '@/context/ThemeContext';

export default function SettingsPage() {
  const { theme, toggleTheme } = useTheme();

  return (
    <AppShell>
      <Navbar showSearch={false} />
      <div className="page-header">
        <div>
          <h1 className="page-title">Settings</h1>
          <p className="page-subtitle">Personalize your BOLT experience.</p>
        </div>
      </div>

      <div className="card" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div>
          <h3 style={{ margin: 0 }}>Appearance</h3>
          <p style={{ margin: '4px 0 0', color: 'var(--text-secondary)', fontSize: 14 }}>
            Currently using {theme === 'light' ? 'Light' : 'Dark'} mode.
          </p>
        </div>
        <button className="pill-btn outline" onClick={toggleTheme}>
          Switch to {theme === 'light' ? 'Dark' : 'Light'}
        </button>
      </div>
    </AppShell>
  );
}
