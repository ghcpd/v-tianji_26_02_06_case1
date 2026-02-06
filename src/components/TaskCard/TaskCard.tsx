import { Link } from 'react-router-dom';
import type { Task } from '@/types/task';
import { Card } from '@/components/Card';
import { formatDate } from '@/utils/format';
import { STATUS_LABELS, PRIORITY_LABELS } from '@/constants/labels';
import styles from './TaskCard.module.css';

interface TaskCardProps {
  task: Task;
}

export function TaskCard({ task }: TaskCardProps) {
  return (
    <Card highlight={task.priority === 'high'}>
      <Link to={`/tasks/${task.id}`} className={styles.link}>
        <h3 className={styles.title}>{task.title}</h3>
        {task.description && (
          <p className={styles.desc}>{task.description}</p>
        )}
        <div className={styles.meta}>
          <span className={styles.status}>{STATUS_LABELS[task.status] ?? task.status}</span>
          <span className={styles.priority}>{PRIORITY_LABELS[task.priority]}</span>
          {task.dueDate && (
            <span className={styles.due}>Due {formatDate(task.dueDate)}</span>
          )}
        </div>
      </Link>
    </Card>
  );
}
