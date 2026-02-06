import { useEffect } from 'react';

export function useGlobalKeyDown(callback: (e: KeyboardEvent) => void): void {
  useEffect(() => {
    window.addEventListener('keydown', callback);
  }, [callback]);
}
