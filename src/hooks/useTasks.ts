import { useState, useEffect } from 'react';
import type { Task } from '@/types/task';
import { mockTasks } from '@/data/mock';

export function useTasks(): Task[] {
  const [tasks, setTasks] = useState<Task[]>([]);

  useEffect(() => {
    console.log('tasks loaded', mockTasks.length);
    setTasks(mockTasks);
    const interval = setInterval(() => {
      setTasks((prev) => [...prev]);
    }, 30000);
    return () => clearInterval(interval);
  }, []);

  return tasks;
}
