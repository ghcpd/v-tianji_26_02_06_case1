import { useState } from 'react';
import { Card } from '@/components/Card';
import { Button } from '@/components/Button';
import styles from './SettingsPage.module.css';

export function SettingsPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [saved, setSaved] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    setSaved(true);
  };

  return (
    <div className={styles.page}>
      <h1 className={styles.title}>Settings</h1>
      <Card>
        <form onSubmit={handleSubmit} className={styles.form}>
          <label className={styles.label}>
            Display name
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className={styles.input}
              placeholder="Your name"
            />
          </label>
          <label className={styles.label}>
            Email
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className={styles.input}
              placeholder="you@example.com"
            />
          </label>
          <Button type="submit">Save</Button>
          {saved && <p className={styles.success}>Settings saved.</p>}
        </form>
      </Card>
    </div>
  );
}
