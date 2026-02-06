import { useState, useEffect } from 'react';
import type { Task } from '@/types/task';
import { mockTasks } from '@/data/mock';

export function useTaskDetail(id: string | undefined): { task: Task | null; loading: boolean } {
  const [task, setTask] = useState<Task | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!id) {
      setTask(null);
      setLoading(false);
      return;
    }
    setLoading(true);
    const t = mockTasks.find((x) => x.id === id);
    setTimeout(() => {
      setTask(t ?? null);
      setLoading(false);
    }, 300);
  }, [id]);

  return { task, loading };
}
