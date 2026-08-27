'use client';

import { useEffect, useState } from 'react';
import AppShell from '@/components/AppShell';
import Navbar from '@/components/Navbar/Navbar';
import { getProgress } from '@/lib/api';

const FALLBACK = {
  labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May'],
  progress: [52, 43, 66, 52, 66],
  premium: [31, 76, 104, 92, 114],
};

export default function ProgressPage() {
  const [data, setData] = useState(FALLBACK);

  useEffect(() => {
    let cancelled = false;
    getProgress()
      .then((json) => {
        if (!cancelled) setData(json);
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, []);

  const max = Math.max(...data.progress, ...data.premium) * 1.1;

  return (
    <AppShell>
      <Navbar showSearch={false} />
      <div className="page-header">
        <div>
          <h1 className="page-title">Progress</h1>
          <p className="page-subtitle">Track your learning momentum over time.</p>
        </div>
      </div>

      <div className="card">
        <div style={{ display: 'flex', gap: 16, marginBottom: 20, fontSize: 13, color: 'var(--text-secondary)' }}>
          <span style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <span style={{ width: 10, height: 10, borderRadius: 3, background: 'var(--purple-soft)' }} />
            Progress
          </span>
          <span style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <span style={{ width: 10, height: 10, borderRadius: 3, background: 'var(--mint)' }} />
            Premium
          </span>
        </div>

        <div style={{ display: 'flex', alignItems: 'flex-end', gap: 28, height: 260, paddingLeft: 8 }}>
          {data.labels.map((label, i) => (
            <div key={label} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8, flex: 1 }}>
              <div style={{ display: 'flex', alignItems: 'flex-end', gap: 6, height: 220 }}>
                <div
                  style={{
                    width: 22,
                    borderRadius: '6px 6px 0 0',
                    background: 'var(--purple-soft)',
                    height: `${(data.progress[i] / max) * 100}%`,
                  }}
                />
                <div
                  style={{
                    width: 22,
                    borderRadius: '6px 6px 0 0',
                    background: 'var(--mint)',
                    height: `${(data.premium[i] / max) * 100}%`,
                  }}
                />
              </div>
              <span style={{ fontSize: 13, color: 'var(--text-secondary)' }}>{label}</span>
            </div>
          ))}
        </div>
      </div>
    </AppShell>
  );
}
