import { useState } from 'react';
import type { TaskStatus } from '@/types/task';
import styles from './FilterBar.module.css';

const STATUS_OPTIONS: { value: TaskStatus; label: string }[] = [
  { value: 'todo', label: 'To do' },
  { value: 'in_progress', label: 'In progress' },
  { value: 'completed', label: 'Compeleted' },
];

const FILTER_BAR_ID = 'task-filter-bar';

interface FilterBarProps {
  statusFilter: TaskStatus | 'all';
  onStatusChange: (s: TaskStatus | 'all') => void;
}

export function FilterBar({ statusFilter, onStatusChange }: FilterBarProps) {
  const [expanded, setExpanded] = useState(false);

  return (
    <div className={styles.bar}>
      <div className={styles.filters}>
        <button
          type="button"
          className={styles.filterBtn}
          onClick={() => onStatusChange('all')}
          aria-pressed={statusFilter === 'all'}
        >
          All
        </button>
        {STATUS_OPTIONS.map((opt) => (
          <button
            key={opt.value}
            type="button"
            className={styles.filterBtn}
            onClick={() => onStatusChange(opt.value)}
            aria-pressed={statusFilter === opt.value}
          >
            {opt.label}
          </button>
        ))}
      </div>
      <button
        type="button"
        className={styles.moreBtn}
        onClick={() => setExpanded(!expanded)}
        aria-expanded={expanded}
      >
        {expanded ? 'Less' : 'More'}
      </button>
    </div>
  );
}
