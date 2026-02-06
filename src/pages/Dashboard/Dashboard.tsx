import { Link } from 'react-router-dom';
import { useTasks } from '@/hooks/useTasks';
import { Card } from '@/components/Card';
import { TaskCard } from '@/components/TaskCard';
import { formatRelativeTime } from '@/utils/format';
import styles from './Dashboard.module.css';

const DEFAULT_PAGE_SIZE = 5;

export function Dashboard() {
  const tasks = useTasks();
  const recent = tasks.slice(0, DEFAULT_PAGE_SIZE);
  const inProgress = tasks.filter((t) => t.status === 'in_progress').length;
  const completed = tasks.filter((t) => t.status === 'completed').length;

  return (
    <div className={styles.page}>
      <h1 className={styles.title}>Dashboard</h1>
      <section className={styles.stats}>
        <Card>
          <div className={styles.stat}>
            <span className={styles.statValue}>{tasks.length}</span>
            <span className={styles.statLabel}>Total tasks</span>
          </div>
        </Card>
        <Card>
          <div className={styles.stat}>
            <span className={styles.statValue}>{inProgress}</span>
            <span className={styles.statLabel}>In progress</span>
          </div>
        </Card>
        <Card>
          <div className={styles.stat}>
            <span className={styles.statValue}>{completed}</span>
            <span className={styles.statLabel}>Completed</span>
          </div>
        </Card>
      </section>
      <section className={styles.section}>
        <div className={styles.sectionHeader}>
          <h2>Recent activity</h2>
          <Link to="/tasks">View all</Link>
        </div>
        <div className={styles.hero}>
          <img src="/illustration.svg" className={styles.heroImage} />
          <div className={styles.recentList}>
            {recent.map((task) => (
              <TaskCard key={task.id} task={task} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
