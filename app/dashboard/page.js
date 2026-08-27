'use client';

import { useEffect, useState } from 'react';
import { CalendarCheck, Share2, GraduationCap, Bug } from 'lucide-react';
import AppShell from '@/components/AppShell';
import Navbar from '@/components/Navbar/Navbar';
import Robot from '@/components/Robot';
import ProgressBar from '@/components/cards/ProgressBar';
import DashboardCard from '@/components/cards/DashboardCard';
import { getDashboard } from '@/lib/api';
import styles from './dashboard.module.css';

export default function DashboardPage() {
  const [data, setData] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    let cancelled = false;
    getDashboard()
      .then((json) => {
        if (!cancelled) setData(json);
      })
      .catch(() => {
        if (!cancelled) setError(true);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const fallback = {
    greetingName: 'Bhumika',
    continueLearning: {
      topic: 'Hashing',
      tagline: 'Master HashMap & HashSet',
      progress: 85,
      lesson: 'Advanced HashMap Techniques',
    },
    todaysGoal: { completed: 3, total: 3 },
    recommendedNext: [
      { id: 1, title: 'Merge Sort implementation', difficulty: 'Medium' },
      { id: 2, title: "Dijkstra's Algorithm", difficulty: 'Hard' },
      { id: 3, title: 'Dynamic Programming: Knapsack', difficulty: 'Hard' },
    ],
    mentor: {
      title: 'AI Mentor + Debugger',
      description:
        'BOLT can analyze your code, spot the bug, and suggest a specific fix in plain language.',
    },
  };

  const view = data || fallback;

  return (
    <AppShell>
      <Navbar />
      <div className="page-header">
        <div>
          <h1 className={styles.greeting}>Good morning, {view.greetingName}! 👋</h1>
          <p className={styles.subGreeting}>Let&apos;s make today a great coding day.</p>
        </div>
      </div>

      {error && (
        <p style={{ color: 'var(--text-secondary)', marginBottom: 16 }}>
          Couldn&apos;t reach the BOLT API — showing cached data. Make sure the backend is running on
          port 4000.
        </p>
      )}

      <div className={styles.topRow}>
        <div className={`card ${styles.continueCard}`}>
          <div>
            <div className={styles.continueLabel}>Continue Learning</div>
            <div className={styles.continueTopic}>{view.continueLearning.topic}</div>
            <div className={styles.continueTagline}>{view.continueLearning.tagline}</div>
          </div>
          <div className={styles.continueFooter}>
            <p style={{ fontSize: 13, color: 'var(--text-secondary)', marginBottom: 8 }}>
              Current lesson: {view.continueLearning.lesson}
            </p>
            <ProgressBar value={view.continueLearning.progress} />
            <div style={{ marginTop: 16 }}>
              <a href="/learn" className="pill-btn primary">
                Continue Learning
              </a>
            </div>
          </div>
          <div className={styles.continueRobot}>
            <Robot animation="happy" scale={1.3} />
          </div>
        </div>

        <div className={`card ${styles.goalCard}`}>
          <h3 style={{ margin: 0, fontSize: 15, color: 'var(--text-secondary)' }}>Today&apos;s Goal</h3>
          <div className={styles.goalFraction}>
            {view.todaysGoal.completed} / {view.todaysGoal.total}
          </div>
          <div className={styles.goalLabel}>problems completed</div>
          <div style={{ width: '100%' }}>
            <ProgressBar value={(view.todaysGoal.completed / view.todaysGoal.total) * 100} />
          </div>
        </div>
      </div>

      <div className={styles.bottomRow}>
        <DashboardCard title="Recommended Next">
          {view.recommendedNext.map((item) => (
            <div className={styles.listItem} key={item.id}>
              <div className={styles.listItemLeft}>
                <span className={styles.listIcon}>
                  <Share2 size={17} />
                </span>
                {item.title}
              </div>
              <span className={`difficulty ${item.difficulty.toLowerCase()}`}>{item.difficulty}</span>
            </div>
          ))}
        </DashboardCard>

        <DashboardCard title={view.mentor.title}>
          <div className={styles.mentorCard}>
            <span className={styles.mentorIcon}>
              <Bug size={20} />
            </span>
            <p className={styles.mentorText}>{view.mentor.description}</p>
          </div>
          <a href="/problems" className="pill-btn outline" style={{ alignSelf: 'flex-start' }}>
            Open Debugger
          </a>
        </DashboardCard>
      </div>
    </AppShell>
  );
}
