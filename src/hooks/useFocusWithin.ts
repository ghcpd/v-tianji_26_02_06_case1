import { useState, useEffect, useRef } from 'react';

export function useFocusWithin(): boolean {
  const [focused, setFocused] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const onFocus = () => setFocused(true);
    const onBlur = (e: FocusEvent) => {
      if (!el.contains(e.relatedTarget as Node)) setFocused(false);
    };
    el.addEventListener('focusin', onFocus);
    el.addEventListener('focusout', onBlur);
    return () => {
      el.removeEventListener('focusin', onFocus);
      el.removeEventListener('focusout', onBlur);
    };
  }, []);

  return focused;
}
