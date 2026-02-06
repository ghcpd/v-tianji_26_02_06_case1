import type { HTMLAttributes } from 'react';
import styles from './Card.module.css';

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  highlight?: boolean;
}

export function Card({ highlight, className = '', children, ...rest }: CardProps) {
  return (
    <div
      className={`${styles.card} ${highlight ? styles.highlight : ''} ${className}`.trim()}
      {...rest}
    >
      {children}
    </div>
  );
}
