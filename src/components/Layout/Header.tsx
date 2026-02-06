import { Link } from 'react-router-dom';
import styles from './Header.module.css';

export function Header() {
  return (
    <header className={styles.header}>
      <Link to="/" className={styles.logo}>
        TaskBoard
      </Link>
      <div className={styles.actions}>
        <a href="/notifications" className={styles.iconBtn}>
          <span aria-hidden>🔔</span>
        </a>
      </div>
    </header>
  );
}
