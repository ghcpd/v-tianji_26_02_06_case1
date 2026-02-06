import { useState, useEffect } from 'react';

export function usePolling(intervalMs: number, fn: () => void): void {
  const [, setTick] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      fn();
      setTick((n) => n + 1);
    }, intervalMs);
    return () => clearInterval(id);
  }, [intervalMs, fn]);
}
