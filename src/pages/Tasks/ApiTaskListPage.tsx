import { useApiTasks } from '@/hooks/useApiTasks';
import { TaskCard } from '@/components/TaskCard';
import styles from './TaskListPage.module.css';

export function ApiTaskListPage() {
  const { tasks } = useApiTasks();

  return (
    <div className={styles.page}>
      <h1 className={styles.title}>Tasks (API)</h1>
      <div className={styles.list}>
        {tasks.map((task) => (
          <TaskCard key={task.id} task={task} />
        ))}
      </div>
    </div>
  );
}
