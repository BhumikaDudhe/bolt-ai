const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000/api';

async function request(path) {
  const response = await fetch(`${API_URL}${path}`, { cache: 'no-store' });
  if (!response.ok) {
    throw new Error(`Request to ${path} failed with status ${response.status}`);
  }
  return response.json();
}

export function getHealth() {
  return request('/health');
}

export function getDashboard() {
  return request('/dashboard');
}

export function getLearnTopics() {
  return request('/learn');
}

export function getProgress() {
  return request('/progress');
}

export function getProblems() {
  return request('/problems');
}
