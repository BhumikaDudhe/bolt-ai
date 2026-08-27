'use client';

import { useEffect, useState } from 'react';
import {
  Search,
  Columns3,
  Hash,
  Link2,
  Layers,
  GitBranch,
  Share2,
  Workflow,
  Brain,
} from 'lucide-react';
import AppShell from '@/components/AppShell';
import Navbar from '@/components/Navbar/Navbar';
import Robot from '@/components/Robot';
import TopicCard from '@/components/cards/TopicCard';
import { getLearnTopics } from '@/lib/api';
import styles from './learn.module.css';

const ICONS = {
  columns: Columns3,
  hash: Hash,
  link: Link2,
  layers: Layers,
  'git-branch': GitBranch,
  'share-2': Share2,
  workflow: Workflow,
  brain: Brain,
  search: Search,
};

const FALLBACK_TOPICS = [
  { id: 'arrays', name: 'Arrays', icon: 'columns', progress: 30, lessons: 15, difficulty: ['Easy', 'Easy'] },
  { id: 'hashing', name: 'Hashing', icon: 'hash', progress: 85, lessons: 15, difficulty: ['Medium', 'Easy'] },
  { id: 'linked-list', name: 'Linked List', icon: 'link', progress: 30, lessons: 19, difficulty: ['Medium', 'Easy'] },
  { id: 'stack-queue', name: 'Stack & Queue', icon: 'layers', progress: 20, lessons: 12, difficulty: ['Medium', 'Easy'] },
  { id: 'trees', name: 'Trees', icon: 'git-branch', progress: 70, lessons: 10, difficulty: ['Easy', 'Easy'] },
  { id: 'graphs-1', name: 'Graphs', icon: 'share-2', progress: 65, lessons: 12, difficulty: ['Medium', 'Hard'] },
  { id: 'graphs-2', name: 'Graphs', icon: 'workflow', progress: 85, lessons: 15, difficulty: ['Hard', 'Easy'] },
  { id: 'dp', name: 'Dynamic Programming', icon: 'brain', progress: 75, lessons: 10, difficulty: ['Hard', 'Easy'] },
  { id: 'sorting', name: 'Sorting & Searching', icon: 'search', progress: 60, lessons: 10, difficulty: ['Easy', 'Hard'] },
];

export default function LearnPage() {
  const [topics, setTopics] = useState(FALLBACK_TOPICS);
  const [query, setQuery] = useState('');

  useEffect(() => {
    let cancelled = false;
    getLearnTopics()
      .then((json) => {
        if (!cancelled && json.topics) setTopics(json.topics);
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, []);

  const filtered = topics.filter((t) => t.name.toLowerCase().includes(query.toLowerCase()));

  return (
    <AppShell>
      <Navbar showSearch={false} />
      <div className="page-header">
        <div>
          <h1 className="page-title">Learn</h1>
          <p className="page-subtitle">Choose a topic and start your learning journey.</p>
        </div>
      </div>

      <div className={styles.topBar}>
        <div className="search-input" style={{ flex: 1, maxWidth: 420 }}>
          <Search size={16} />
          <input
            placeholder="Search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            aria-label="Search topics"
          />
        </div>
        <button className="pill-btn outline">Filters</button>
      </div>

      <div className={styles.grid}>
        {filtered.map((topic) => (
          <TopicCard
            key={topic.id}
            icon={ICONS[topic.icon] || Columns3}
            name={topic.name}
            progress={topic.progress}
            lessons={topic.lessons}
            difficultyLow={topic.difficulty[0]}
            difficultyHigh={topic.difficulty[1]}
          />
        ))}
      </div>

      <div className={styles.robotDock}>
        <Robot animation="mentor" scale={1.2} />
      </div>
    </AppShell>
  );
}
