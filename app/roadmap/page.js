import AppShell from '@/components/AppShell';
import Navbar from '@/components/Navbar/Navbar';
import ProgressBar from '@/components/cards/ProgressBar';

const STAGES = [
  { id: 1, title: 'Foundations', detail: 'Arrays, Strings, Hashing', progress: 80 },
  { id: 2, title: 'Linear Structures', detail: 'Linked List, Stack & Queue', progress: 45 },
  { id: 3, title: 'Trees & Graphs', detail: 'Traversals, Shortest Paths', progress: 30 },
  { id: 4, title: 'Dynamic Programming', detail: 'Knapsack, LIS, Grid DP', progress: 10 },
  { id: 5, title: 'Interview Ready', detail: 'Mock interviews, timed rounds', progress: 0 },
];

export default function RoadmapPage() {
  return (
    <AppShell>
      <Navbar showSearch={false} />
      <div className="page-header">
        <div>
          <h1 className="page-title">Roadmap</h1>
          <p className="page-subtitle">Your personalized path from fundamentals to interview-ready.</p>
        </div>
      </div>

      <div className="grid" style={{ gap: 18 }}>
        {STAGES.map((stage) => (
          <div className="card" key={stage.id} style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <h3 style={{ margin: 0, fontSize: 17 }}>
                Stage {stage.id} — {stage.title}
              </h3>
              <span style={{ fontSize: 13, color: 'var(--text-secondary)' }}>{stage.progress}%</span>
            </div>
            <p style={{ margin: 0, color: 'var(--text-secondary)', fontSize: 14 }}>{stage.detail}</p>
            <ProgressBar value={stage.progress} />
          </div>
        ))}
      </div>
    </AppShell>
  );
}
