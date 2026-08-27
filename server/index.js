const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 4000;

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', service: 'bolt-api', time: new Date().toISOString() });
});

app.get('/api/dashboard', (req, res) => {
  res.json({
    greetingName: 'Bhumika',
    continueLearning: {
      topic: 'Hashing',
      tagline: 'Master HashMap & HashSet',
      progress: 85,
      lesson: 'Advanced HashMap Techniques',
    },
    todaysGoal: {
      completed: 3,
      total: 3,
    },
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
  });
});

app.get('/api/learn', (req, res) => {
  res.json({
    topics: [
      { id: 'arrays', name: 'Arrays', icon: 'columns', progress: 30, lessons: 15, difficulty: ['Easy', 'Easy'] },
      { id: 'hashing', name: 'Hashing', icon: 'hash', progress: 85, lessons: 15, difficulty: ['Medium', 'Easy'] },
      { id: 'linked-list', name: 'Linked List', icon: 'link', progress: 30, lessons: 19, difficulty: ['Medium', 'Easy'] },
      { id: 'stack-queue', name: 'Stack & Queue', icon: 'layers', progress: 20, lessons: 12, difficulty: ['Medium', 'Easy'] },
      { id: 'trees', name: 'Trees', icon: 'git-branch', progress: 70, lessons: 10, difficulty: ['Easy', 'Easy'] },
      { id: 'graphs-1', name: 'Graphs', icon: 'share-2', progress: 65, lessons: 12, difficulty: ['Medium', 'Hard'] },
      { id: 'graphs-2', name: 'Graphs', icon: 'workflow', progress: 85, lessons: 15, difficulty: ['Hard', 'Easy'] },
      { id: 'dp', name: 'Dynamic Programming', icon: 'brain', progress: 75, lessons: 10, difficulty: ['Hard', 'Easy'] },
      { id: 'sorting', name: 'Sorting & Searching', icon: 'search', progress: 60, lessons: 10, difficulty: ['Easy', 'Hard'] },
    ],
  });
});

app.get('/api/progress', (req, res) => {
  res.json({
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May'],
    progress: [52, 43, 66, 52, 66],
    premium: [31, 76, 104, 92, 114],
  });
});

app.get('/api/problems', (req, res) => {
  res.json({
    problems: [
      { id: 1, title: 'Two Sum', topic: 'Arrays', difficulty: 'Easy', solved: true },
      { id: 2, title: 'Merge Intervals', topic: 'Arrays', difficulty: 'Medium', solved: false },
      { id: 3, title: 'Group Anagrams', topic: 'Hashing', difficulty: 'Medium', solved: true },
      { id: 4, title: "Dijkstra's Algorithm", topic: 'Graphs', difficulty: 'Hard', solved: false },
      { id: 5, title: '0/1 Knapsack', topic: 'Dynamic Programming', difficulty: 'Hard', solved: false },
    ],
  });
});

app.use((req, res) => {
  res.status(404).json({ error: 'Not found' });
});

app.listen(PORT, () => {
  console.log(`BOLT API listening on http://localhost:${PORT}`);
});
