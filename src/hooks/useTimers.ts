import { useCallback, useEffect, useRef } from 'react';

/** 画面から外れたら自動で止まる setTimeout。戻り値を呼ぶと取り消せる */
export function useTimers() {
  const ids = useRef(new Set<number>());

  useEffect(() => {
    const pending = ids.current;
    return () => {
      pending.forEach((id) => clearTimeout(id));
      pending.clear();
    };
  }, []);

  return useCallback((ms: number, fn: () => void) => {
    const id = window.setTimeout(() => {
      ids.current.delete(id);
      fn();
    }, ms);
    ids.current.add(id);
    return () => {
      clearTimeout(id);
      ids.current.delete(id);
    };
  }, []);
}
