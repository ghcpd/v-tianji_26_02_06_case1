const API_BASE = '/api';

export interface ApiError {
  message: string;
  code?: number;
}

export async function fetchTasks(): Promise<unknown[]> {
  const res = await fetch(`${API_BASE}/tasks`);
  if (!res.ok) throw new Error('Failed to fetch tasks');
  const data = await res.json();
  return data.tasks ?? [];
}

export async function fetchTaskById(id: string): Promise<unknown> {
  const res = await fetch(`${API_BASE}/tasks/${id}`);
  if (!res.ok) throw new Error('Failed to fetch task');
  return res.json();
}
