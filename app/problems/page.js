'use client';

import { useEffect, useState } from 'react';
import { CheckCircle2, Circle, Search } from 'lucide-react';
import AppShell from '@/components/AppShell';
import Navbar from '@/components/Navbar/Navbar';
import { getProblems } from '@/lib/api';

const FALLBACK = [
  { id: 1, title: 'Two Sum', topic: 'Arrays', difficulty: 'Easy', solved: true },
  { id: 2, title: 'Merge Intervals', topic: 'Arrays', difficulty: 'Medium', solved: false },
  { id: 3, title: 'Group Anagrams', topic: 'Hashing', difficulty: 'Medium', solved: true },
  { id: 4, title: "Dijkstra's Algorithm", topic: 'Graphs', difficulty: 'Hard', solved: false },
  { id: 5, title: '0/1 Knapsack', topic: 'Dynamic Programming', difficulty: 'Hard', solved: false },
];

export default function ProblemsPage() {
  const [problems, setProblems] = useState(FALLBACK);

  useEffect(() => {
    let cancelled = false;
    getProblems()
      .then((json) => {
        if (!cancelled && json.problems) setProblems(json.problems);
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <AppShell>
      <Navbar showSearch={false} />
      <div className="page-header">
        <div>
          <h1 className="page-title">Problems</h1>
          <p className="page-subtitle">Practice problems curated to match your current level.</p>
        </div>
      </div>

      <div className="search-input" style={{ maxWidth: 420, marginBottom: 24 }}>
        <Search size={16} />
        <input placeholder="Search problems" aria-label="Search problems" />
      </div>

      <div className="card" style={{ padding: 0 }}>
        {problems.map((p, i) => (
          <div
            key={p.id}
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: '18px 24px',
              borderBottom: i === problems.length - 1 ? 'none' : '1px solid var(--border)',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
              {p.solved ? (
                <CheckCircle2 size={20} color="var(--mint)" />
              ) : (
                <Circle size={20} color="var(--text-secondary)" />
              )}
              <div>
                <div style={{ fontWeight: 600, fontSize: 15 }}>{p.title}</div>
                <div style={{ fontSize: 13, color: 'var(--text-secondary)' }}>{p.topic}</div>
              </div>
            </div>
            <span className={`difficulty ${p.difficulty.toLowerCase()}`}>{p.difficulty}</span>
          </div>
        ))}
      </div>
    </AppShell>
  );
}
