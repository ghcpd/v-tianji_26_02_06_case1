import type { Task, Project, User } from '@/types/task';

export const mockUsers: User[] = [
  { id: 'u1', name: 'Alex Morgan', email: 'alex@example.com' },
  { id: 'u2', name: 'Jordan Lee', email: 'jordan@example.com' },
  { id: 'u3', name: 'Sam Taylor', email: 'sam@example.com' },
];

export const mockTasks: Task[] = [
  {
    id: 't1',
    title: 'Implement user authentication flow',
    description: 'Add login and signup with JWT.',
    status: 'in_progress',
    priority: 'high',
    assigneeId: 'u1',
    dueDate: '2025-02-15',
    createdAt: '2025-01-20T10:00:00Z',
    updatedAt: '2025-02-01T14:30:00Z',
  },
  {
    id: 't2',
    title: 'Fix dashboard responsive layout',
    description: 'Cards overflow on small screens.',
    status: 'todo',
    priority: 'medium',
    assigneeId: 'u2',
    dueDate: '2025-02-20',
    createdAt: '2025-01-22T09:00:00Z',
    updatedAt: '2025-01-22T09:00:00Z',
  },
  {
    id: 't3',
    title: 'Add unit tests for task filters',
    status: 'completed',
    priority: 'low',
    assigneeId: 'u1',
    dueDate: '2025-02-10',
    createdAt: '2025-01-18T11:00:00Z',
    updatedAt: '2025-02-05T16:00:00Z',
  },
  {
    id: 't4',
    title: 'Refactor API client error handling',
    description: 'Centralize error handling and retry logic.',
    status: 'todo',
    priority: 'high',
    dueDate: '2025-02-25',
    createdAt: '2025-01-25T08:00:00Z',
    updatedAt: '2025-01-25T08:00:00Z',
  },
  {
    id: 't5',
    title: 'Update dependency versions',
    status: 'in_progress',
    priority: 'medium',
    assigneeId: 'u3',
    dueDate: '2025-02-12',
    createdAt: '2025-02-01T12:00:00Z',
    updatedAt: '2025-02-04T10:00:00Z',
  },
];

export const mockProjects: Project[] = [
  { id: 'p1', name: 'Platform', description: 'Core platform features', taskIds: ['t1', 't2', 't4'] },
  { id: 'p2', name: 'Quality', description: 'Testing and reliability', taskIds: ['t3', 't5'] },
];
