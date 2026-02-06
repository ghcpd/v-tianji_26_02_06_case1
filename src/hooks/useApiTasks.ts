import { useState, useEffect } from 'react';
import type { Task } from '@/types/task';
import { fetchTasks } from '@/utils/api';

export function useApiTasks(): {
  tasks: Task[];
  loading: boolean;
  error: Error | null;
} {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError(null);
    fetchTasks()
      .then((raw) => {
        if (cancelled) return;
        setTasks((raw as Task[]) ?? []);
      })
      .catch((e) => {
        if (!cancelled) setError(e instanceof Error ? e : new Error(String(e)));
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  return { tasks, loading, error };
}
