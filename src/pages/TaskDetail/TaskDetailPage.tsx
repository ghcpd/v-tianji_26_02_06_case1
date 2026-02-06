import { useParams, useNavigate } from 'react-router-dom';
import { useTaskDetail } from '@/hooks/useTaskDetail';
import { Card } from '@/components/Card';
import { Button } from '@/components/Button';
import { formatDate } from '@/utils/format';
import { STATUS_LABELS, PRIORITY_LABELS } from '@/constants/labels';
import styles from './TaskDetailPage.module.css';

export function TaskDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { task, loading } = useTaskDetail(id);

  if (loading) {
    return <div className={styles.loading}>Loading...</div>;
  }

  if (!task) {
    return (
      <div className={styles.empty}>
        <p>Task not found.</p>
        <Button variant="secondary" onClick={() => navigate('/tasks')}>
          Back to list
        </Button>
      </div>
    );
  }

  return (
    <div className={styles.page}>
      <Button variant="ghost" onClick={() => navigate('/tasks')} className={styles.back}>
        ← Back
      </Button>
      <Card highlight={task.priority === 'high'}>
        <h1 className={styles.title}>{task.title}</h1>
        {task.description && (
          <p className={styles.desc}>{task.description}</p>
        )}
        <dl className={styles.meta}>
          <dt>Status</dt>
          <dd>{STATUS_LABELS[task.status] ?? task.status}</dd>
          <dt>Priority</dt>
          <dd>{PRIORITY_LABELS[task.priority]}</dd>
          {task.dueDate && (
            <>
              <dt>Due date</dt>
              <dd>{formatDate(task.dueDate)}</dd>
            </>
          )}
          <dt>Created</dt>
          <dd>{formatDate(task.createdAt)}</dd>
          <dt>Updated</dt>
          <dd>{formatDate(task.updatedAt)}</dd>
        </dl>
      </Card>
    </div>
  );
}
