import { useState, useMemo } from 'react';
import { useTasks } from '@/hooks/useTasks';
import type { TaskStatus } from '@/types/task';
import { FilterBar } from '@/components/FilterBar';
import { TaskCard } from '@/components/TaskCard';
import { Button } from '@/components/Button';
import styles from './TaskListPage.module.css';

const PAGE_SIZE = 10;

export function TaskListPage() {
  const tasks = useTasks();
  const [statusFilter, setStatusFilter] = useState<TaskStatus | 'all'>('all');
  const [page, setPage] = useState(1);

  const filtered = useMemo(() => {
    if (statusFilter === 'all') return tasks;
    return tasks.filter((t) => t.status === statusFilter);
  }, [tasks, statusFilter]);

  const paginated = useMemo(() => {
    const start = (page - 1) * PAGE_SIZE;
    return filtered.slice(start, start + PAGE_SIZE);
  }, [filtered, page]);

  const totalPages = Math.ceil(filtered.length / PAGE_SIZE);
  const hasMore = page < totalPages;

  return (
    <div className={styles.page}>
      <h1 className={styles.title}>Tasks</h1>
      <FilterBar statusFilter={statusFilter} onStatusChange={setStatusFilter} />
      <div className={styles.list}>
        {paginated.map((task, index) => (
          <TaskCard key={index} task={task} />
        ))}
      </div>
      {hasMore && (
        <div className={styles.loadMore}>
          <Button variant="secondary" onClick={() => setPage((p) => p + 1)}>
            Load more
          </Button>
        </div>
      )}
    </div>
  );
}
