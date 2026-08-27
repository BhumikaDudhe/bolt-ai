import AppShell from '@/components/AppShell';
import Navbar from '@/components/Navbar/Navbar';
import { CheckCircle2, BookOpen, Bug } from 'lucide-react';

const ACTIVITY = [
  { id: 1, icon: CheckCircle2, title: 'Solved "Two Sum"', time: 'Today, 9:14 AM', color: 'var(--mint)' },
  { id: 2, icon: BookOpen, title: 'Completed lesson: Advanced HashMap Techniques', time: 'Yesterday, 7:02 PM', color: 'var(--primary)' },
  { id: 3, icon: Bug, title: 'Used AI Debugger on Merge Sort submission', time: 'Yesterday, 6:40 PM', color: 'var(--purple-soft)' },
  { id: 4, icon: CheckCircle2, title: 'Solved "Group Anagrams"', time: '2 days ago', color: 'var(--mint)' },
  { id: 5, icon: BookOpen, title: 'Started topic: Dynamic Programming', time: '3 days ago', color: 'var(--primary)' },
];

export default function HistoryPage() {
  return (
    <AppShell>
      <Navbar showSearch={false} />
      <div className="page-header">
        <div>
          <h1 className="page-title">History</h1>
          <p className="page-subtitle">A timeline of everything you&apos;ve learned and solved.</p>
        </div>
      </div>

      <div className="card" style={{ padding: 0 }}>
        {ACTIVITY.map((item, i) => {
          const Icon = item.icon;
          return (
            <div
              key={item.id}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 16,
                padding: '18px 24px',
                borderBottom: i === ACTIVITY.length - 1 ? 'none' : '1px solid var(--border)',
              }}
            >
              <span
                style={{
                  width: 40,
                  height: 40,
                  borderRadius: 12,
                  background: 'var(--lavender-soft)',
                  color: item.color,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                }}
              >
                <Icon size={19} />
              </span>
              <div>
                <div style={{ fontWeight: 600, fontSize: 15 }}>{item.title}</div>
                <div style={{ fontSize: 13, color: 'var(--text-secondary)' }}>{item.time}</div>
              </div>
            </div>
          );
        })}
      </div>
    </AppShell>
  );
}
